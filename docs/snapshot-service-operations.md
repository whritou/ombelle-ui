# Immutable preset snapshot service operations

This document describes the implementation and operator contract. The hosted service runs on the existing Ombelle Vercel project with Neon Free at `https://ombelle-ui.com`, and the installer is published as `@ombelle-ui/cli`. See [hosted deployment](hosted-deployment.md) and [CLI release](cli-release.md) for the deployment and release record. The public read contract is [Hosted API v1](hosted-api-v1.md); incident procedures (withdrawal on Postgres, rotation, outages) are in [production operations](production-operations.md#incidents). The local SQLite adapter remains available for development.

## Implemented contract

The service accepts a normalized preset draft and returns an immutable snapshot envelope:

```json
{
  "snapshotVersion": "1.0",
  "id": "ps_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "revision": 1,
  "preset": { "schemaVersion": "1.0", "id": "existing-preset-id", "revision": 1 },
  "presetHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "catalogRelease": "0.1.0",
  "compilerVersion": "0.1.0",
  "createdAt": "2026-10-28T12:00:00.000Z",
  "validationStatus": "draft"
}
```

The example is illustrative. The embedded preset ID and revision are retained and remain separate from the generated snapshot ID and revision. The snapshot is schema and semantic validated, normalized, and hashed using the existing canonical preset bytes. `validationStatus` is always `draft`; publishing does not claim quality or accessibility review.

- `POST /api/v1/presets` takes exactly `{ "preset": <preset> }`, JSON UTF-8 without compression, a matching `Origin`, and a UUID-v4 `Idempotency-Key`. A new intent returns `201`; an identical retry with the same key during its 24-hour window returns the same snapshot with `200`. Reusing the key for different content conflicts.
- `GET /api/v1/presets/{id}/{revision}` resolves only an exact immutable revision. Responses are canonical JSON with an ETag and `Cache-Control: public, max-age=0, must-revalidate`; matching validators may return `304` after a fresh availability and integrity check. `HEAD` returns no body. `OPTIONS` has `Allow` and `no-store`; it does not enable CORS.
- Errors use a controlled JSON body with `code`, `message`, `issues`, and `requestId`, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, and `X-Request-ID`. There is no public listing, alias, account, or revision ownership API.
- IDs use `ps_` plus 32 lowercase hexadecimal characters and revision `1`. Every new publication intent gets a new ID. Only a 24-hour idempotent retry reuses one.
- Public snapshots have no automatic expiration. Withdrawal prevents fresh reads and idempotent replays from returning the payload; it cannot recall downloaded cache files or installed source.

## Limits and quotas

The implementation enforces 65,536 UTF-8 bytes for both the incoming and normalized preset, JSON nesting depth 16, a ten-second request-body deadline, and a 128 KiB response/cache/session envelope maximum. Pending editor publication state expires after 24 hours.

Both adapters share 30 POST attempts per client per minute, 200 new publications per client per UTC day, 1,000 new publications per network per UTC day, and 5,000 new publications globally per UTC day across presets and recipes (`apps/www/src/snapshots/server/quotas.ts`). The last 1,000 of the global day are held for light networks: once 4,000 publications exist that day, only networks that have published fewer than 50 times today may publish. The editors publish automatically when a visitor opens Get code, so these budgets cover iterative editing. A client is the trusted ingress IP address; IPv6 clients are keyed on their /64 prefix, since one subscriber can rotate addresses within it. A network is the IPv4 address, or the IPv6 /48 a subscriber is usually delegated, so one subscriber cannot multiply the client budget across its /64s (a /56 holds 256 of them). Network counters live in the `client` daily rate buckets under a `network:` key prefix, so neither store's schema changes. A 429 response names the exhausted budget in its `issues` (`/rateLimit/minute`, `client-day`, `network-day` or `global-day`). Combined store capacity is 100,000 records and 256 MiB of canonical response bytes. SQLite lock wait is 250 ms. Retry attempts count toward the minute attempt quota; idempotent replay does not consume a new-publication daily quota.

Recipe publication uses `POST /api/v1/recipes` with exactly `{ "recipe": <recipe> }` and the same request policy. Reads use `/api/v1/recipes/{id}/{revision}` with `rc_<32 lowercase hexadecimal digits>@1` references. The verified envelope contains the normalized recipe and resolved built-in preset, both canonical hashes, and pinned releases. Recipe and preset idempotency keys occupy one shared namespace; reusing a key across kinds conflicts. Withdrawal and conditional-read availability rules apply to both kinds.

## Runtime and environment

### Neon Postgres adapter

The hosted adapter uses `OMBELLE_SNAPSHOT_BACKEND=postgres` and the integration's pooled `DATABASE_URL`; operator initialization uses `DATABASE_URL_UNPOOLED`. Set the common public-origin/rate-secret settings below. On Vercel, client identity uses its trusted `x-vercel-forwarded-for` header. Preview origins come only from Vercel's deployment environment; `OMBELLE_SNAPSHOT_PRODUCTION_DB_HOST` is required on previews and prevents accidentally using the production endpoint (pooled/direct hostnames are normalized). There is no fallback to SQLite when hosted configuration is incomplete.

Production sets `OMBELLE_PUBLIC_ORIGIN=https://ombelle-ui.com`. Publishing accepts only that `Origin`, so the editors on `ombelle-ui.vercel.app` can no longer publish; reads work on both domains. After the domain move it still held `https://ombelle-ui.vercel.app`, which refused every publication from `ombelle-ui.com` with `ORIGIN_NOT_ALLOWED` until it was changed and production redeployed on 2026-11-28. Change the variable whenever the canonical domain changes, then redeploy: Vercel applies environment changes only to new deployments.

Run the existing `snapshots:init`, `snapshots:withdraw` and `snapshots:unwithdraw` commands with the selected backend. Withdrawal accepts exact preset or recipe references. Database initialization is explicit and idempotent; requests and builds do not run migrations. Both publication kinds share quotas and a 100,000-record/256 MiB canonical-response budget. The payload limit leaves database-overhead headroom and does not guarantee a precise physical database size.

Postgres backups use `pg_dump` with the direct connection and a verified restore on an isolated branch; the SQLite `snapshots:backup` file command is not a Postgres backup. Supply credentials through a protected environment or passfile, never command arguments or logs. Use the Neon provider's recovery window according to the actual plan and retain independent backups appropriate to the release's retention policy. No backup/restore drill or public deployment is claimed by the adapter implementation alone.

`pnpm test:hosted-storage` is a separate, real-Neon test command. It requires explicitly configured `dev-hosted-install-codes` branch credentials and fails if they are absent; default unit/integration tests remain cloud-independent. The development branch is disposable and tests use separately named owned schemas. Never use the production URL as its test connection.

### Local SQLite adapter

The SQLite request handlers require the Node runtime with built-in `node:sqlite`; Edge and ephemeral-only filesystems are unsupported by this adapter. Use a persistent local volume for `OMBELLE_SNAPSHOT_DB_PATH`. Keep the SQLite database on a single writable service instance. Use the Postgres adapter for Vercel rather than a temporary SQLite file.

Configure the service process with:

| Variable | Requirement |
| --- | --- |
| `OMBELLE_SNAPSHOT_DB_PATH` | Absolute path to the initialized SQLite database on persistent storage. |
| `OMBELLE_PUBLIC_ORIGIN` | Canonical service origin, including scheme and port where applicable; public origins use HTTPS. |
| `OMBELLE_SNAPSHOT_RATE_SECRET` | Secret of at least 32 UTF-8 bytes for HMAC-derived client rate keys. |
| `OMBELLE_SNAPSHOT_CLIENT_IP_HEADER` | Optional exact header name set only by trusted ingress. Required for non-loopback public origins. |

For a public origin, configure the reverse proxy to remove any client-supplied copy of the configured identity header and set exactly one validated client IP value. The service rejects missing, malformed, chained, or port-bearing values. It does not trust `X-Forwarded-For` or `Host`; it compares `Origin` to `OMBELLE_PUBLIC_ORIGIN`. Without the trusted header, configuration is accepted only for literal loopback development origins. Do not expose the origin directly to clients if this identity boundary is not enforced.

The private CLI accepts HTTPS snapshot origins. Literal loopback origins such as `http://127.0.0.1:3000` may use HTTP. TLS certificate verification is always enabled. Configure Node to trust the organization's approved CA store when required; never disable certificate verification.

## Built-in preset codes

Each style family's built-in preset (`packages/catalog/src/presets/<family>.json`) is published once as an ordinary snapshot, so an agent asked for "the flat style" can run `init --preset <code>` without asking for one. The codes live in `apps/www/src/site/agents/builtin-presets.ts`, with each snapshot's preset hash. The site lists them in `llms.txt` ("Style families") and in `families[].presetCode` of `/api/v1/catalog`, and the install and theme skills point to them. They were published on 2026-11-28, and each returned `presetHash` matched the catalog preset.

A code is immutable. When a built-in preset changes, `builtin-presets.test.ts` fails because its hash no longer matches. Publish the changed preset again (`POST /api/v1/presets` with `{ "preset": <the catalog JSON> }`, the production `Origin` and a new UUID-v4 `Idempotency-Key`), check that the response's `presetHash` equals the test's expected hash, and replace the code and hash in the file. The old code keeps resolving, so projects that used it are unaffected.

## Initialize, withdraw, restore

Set `OMBELLE_SNAPSHOT_DB_PATH` to the same absolute file used by the service before running operator commands. The commands are repository-local pnpm scripts. The example below uses the SQLite backend; for production Postgres, set `OMBELLE_SNAPSHOT_BACKEND=postgres` with `DATABASE_URL` and `DATABASE_URL_UNPOOLED` instead, as shown in [abusive publisher](production-operations.md#abusive-publisher-or-abusive-content):

```powershell
$env:OMBELLE_SNAPSHOT_DB_PATH = 'D:\snapshot-data\snapshots.sqlite'
pnpm snapshots:init
pnpm snapshots:withdraw ps_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@1 --reason operator-request
pnpm snapshots:unwithdraw ps_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@1
pnpm snapshots:backup 'D:\snapshot-backups\snapshots-2026-10-28.sqlite'
```

Initialization and schema migrations are explicit. Importing code, building the application, or handling a request does not create or migrate the database. Backup uses SQLite's backup API and refuses to overwrite an existing destination; it produces a consistent standalone backup even when the live database is in WAL mode.

There is no restore subcommand. To restore, stop all service processes, preserve the current database separately, copy a verified backup to the configured database path, ensure ownership and access are restricted to the service operator, then start the service and verify a known exact reference. Do not copy or replace a live database while it is open. Reinitialize only an empty/uninitialized database; initialization will reject an unknown/future schema.

Withdrawal reasons are `abuse`, `security`, and `operator-request`. Withdrawal and unwithdrawal change only the operator status record; immutable snapshot bytes remain stored. There is no self-service delete or retention cleanup for public payloads. Monitor database file size, record count, remaining global/client quotas, service errors, lock contention, and backup age using operator-owned monitoring. The private implementation does not yet expose a metrics endpoint or public administration console.

## Private local use

Run the local website with the repository development server and initialized database. The local editor warns before public-style publication; a snapshot reference is readable by anyone who has it. Example CLI commands use an illustrative reference and local origin:

```powershell
pnpm exec node packages/cli/dist/main.js init --preset ps_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@1 --snapshot-origin http://127.0.0.1:3000 --preset-hash bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb --cwd APP --dry-run --json
pnpm exec node packages/cli/dist/main.js init --preset ps_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@1 --snapshot-origin http://127.0.0.1:3000 --preset-hash bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb --cwd APP --yes
```

For an existing project use `theme add`; for the supported component-only path use `add button --preset`. Bare codes resolve against the official origin `https://ombelle-ui.com`; any other origin requires an exact reference with `--snapshot-origin` and `--preset-hash` (or `--recipe-hash`). It verifies the canonical hash and supported catalog/compiler releases before planning. `--yes` does not bypass conflicts or validation. Dry-run, cancellation, conflict, and failed apply do not write cache entries. A successful apply may cache the verified envelope; cache write failure warns after the install succeeds.

Later ordinary adds use the saved local project preset and do not fetch snapshots. `--offline` is explicit and requires a verified cached copy. An offline read cannot learn that an operator withdrew the remote snapshot. This section covers the repository checkout. The published installer accepts the same inputs: `npx @ombelle-ui/cli@1.1.3` resolves bare codes against the official origin without `--snapshot-origin` or a hash.

The CLI cache defaults to `%LOCALAPPDATA%\ombelle\cache\snapshots` on Windows, `~/Library/Caches/ombelle/snapshots` on macOS, and `$XDG_CACHE_HOME/ombelle/snapshots` (or `~/.cache/ombelle/snapshots`) on Unix. `OMBELLE_SNAPSHOT_CACHE_DIR` overrides the location and must be absolute. Reads do not create the directory. Cache writes require a private owned directory, validate entries before use, admit at most 100 entries/16 MiB, and read at most 128 KiB per envelope. Unknown or corrupt entries are left untouched. Unsupported hard-link filesystems cause a cache warning after a successful install; they do not undo it. Windows ACL inspection is read-only and fails closed if unavailable.

## Operations before public launch

In place as of 2026-11-02:

- an HTTPS origin on the Vercel domain;
- managed Neon Postgres storage instead of a persistent disk;
- client identity from Vercel's trusted `x-vercel-forwarded-for` header;
- an explicit operator withdrawal command;
- a publicly distributed CLI (`@ombelle-ui/cli`);
- `/privacy` and `/security` pages, `security.txt`, and GitHub private vulnerability reporting;
- scheduled monitoring (requested hourly, delivered every few hours) of the site, the API, a known code, the advertised CLI, quotas and backup age, through a read-only database role, with an optional external heartbeat and alert webhook;
- a verified Postgres backup and restore drill (first run 2026-11-02), with daily scheduled backups.

See [production operations](production-operations.md) for the runbook, backup cadence and drill log. Privacy requests have no dedicated email address: requesters open a GitHub issue asking for a private channel.

## Rolling out font pairs (schema version 1.1)

A preset that uses extended typography (a heading font, a code font, or a body font outside the three system ids) declares `schemaVersion` `"1.1"`; every other preset keeps `"1.0"`. Snapshot validation reuses the preset validator, and the publish endpoint and the editor's retry store accept both versions, so a service built from this release accepts a `"1.1"` preset. The site holds back the install command for a font preset until the published CLI is at least 0.7.8 (`fontsMinimumCli`). Ship in this order:

1. Deploy a service that accepts `"1.1"` presets and snapshots.
2. Release the CLI. A CLI older than this release rejects a `"1.1"` preset with an unsupported `/schemaVersion` diagnostic, so the editor must not offer fonts to people before the CLI that reads them exists.
3. Expose the font pickers in the preset editor.

Deploying the live service is a maintainer step, not part of the font-pairs change. Presets that stay at `"1.0"` keep working with every earlier CLI.
