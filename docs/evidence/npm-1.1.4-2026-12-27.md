# npm release 1.1.4

Published `@ombelle-ui/cli@1.1.4` on 27 December 2026 with the `latest` tag. npm records publication at `2026-12-27T15:55:04.653Z`.
- **Published by:** the `Publish CLI` workflow ([run 52133092862](https://github.com/whritou/ombelle-ui/actions/runs/52133092862)), run from GitHub Actions on `main` at `a5bee001` after the owner approved the `npm-release` environment.
- **Publishing method:** npm trusted publishing (OIDC, no stored token).
- **Provenance:** SLSA provenance attestation, recorded in the Sigstore transparency log (log index 4598884331). It names `publish-cli.yml` on `main` at `a5bee001`.

The candidate was packed by that run (`pnpm pack:cli -- --release`) and uploaded as the run artifact `cli-release-1.1.4`. Its `release.json` records:
- release mode;
- a clean working tree;
- a version not already on npm;
- `sourceCommit` `a5bee001126aee6c540bc383e3847a2d1d86f1e6`.

Its SHA-512 integrity, which the registry reports for 1.1.4, is:

```text
sha512-h1/nlBQEdU5v92TX382ckkxni9gnccEp5CkBNvuPqSFJy/Eu+Aa6GdTk3ihVBtbT4LLBfRXFk+TEEGZkuW4Fww==
```

**What the package contains:** five files (the standalone CLI, the package manifest, the README, the MIT license and the third-party notices), no workspace dependencies and no install scripts.

**What the release changes:** a patch release, described in the [1.1.4 CHANGELOG entry](../../CHANGELOG.md).
- The Radix edition installs the current releases of 26 Radix packages. No component file changes, and the Base UI edition is unchanged.
- A Sheet or Dialog whose title has its own `id` keeps its accessible name (Radix Dialog 1.3.5).

No CLI command, flag, `--json` field, exit code, lock field or schema changes.

**Checks before publication:**
- **Foundation:** [run 52031986988](https://github.com/whritou/ombelle-ui/actions/runs/52031986988) passed on `a5bee001`, the published commit, with `verify` green. Recorded in [foundation-run.json](foundation-run.json).
  - 6976 unit tests and 953 integration tests.
  - 1185 browser cases with no flaky case, and 467 specimen cases with 2268 audited specimens. The specimen cases include the one documented known failure, CAT-04.
  - 54 consumers.
- **Foundation extended:** [run 52031989230](https://github.com/whritou/ombelle-ui/actions/runs/52031989230) passed on the same commit. Its five browser suites ran; the `hosted-storage` job is green but skipped the Postgres store suite, because the repository has no `OMBELLE_POSTGRES_TEST_*` secrets.

**Checks after publication** (Linux, Node 24.19.0, npm 11.19.0):
- `npm view @ombelle-ui/cli@1.1.4 dist.integrity` equals the integrity in the run's `release.json`, and `dist-tags.latest` is 1.1.4.
- `npm pack @ombelle-ui/cli@1.1.4` is byte-for-byte identical to the run's candidate tarball (`cmp`).
- A fresh script-disabled registry install ran `npm exec --offline -- ombelle --version` (1.1.4) and `--help`.
- `npx @ombelle-ui/cli@1.1.4 init --preset ps_7cca4bd460bbbd996abcf47cb07aa643@1 --dry-run --json` returned `status: planned`, with no warning, against production and wrote no file. It ran in a copy of the Vite fixture with a Tailwind global stylesheet.
- In the same copy, `init` with that preset and `add sheet`, both with `--yes`, declared `@radix-ui/react-dialog` 1.3.5.

**Not run:**
- the Postgres store suite (see Foundation extended above);
- the five package managers' installs of the candidate by hand (procedure step 3); only npm was used, on the published package;
- `ombelle update` from 1.1.3 with the registry package (tried before the release with a build of #245);
- macOS and Windows runs of the published package;
- the manual NVDA, VoiceOver, Safari and Firefox reviews (owner actions).
