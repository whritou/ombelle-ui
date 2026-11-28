# npm release 1.1.3

Published `@ombelle-ui/cli@1.1.3` on 28 November 2026 with the `latest` tag. npm records publication at `2026-11-28T14:45:16.807Z`.
- **Published by:** the `Publish CLI` workflow ([run 46156032561](https://github.com/whritou/ombelle-ui/actions/runs/46156032561)), run from GitHub Actions on `main` at `9e1f5619` after the owner approved the `npm-release` environment.
- **Publishing method:** npm trusted publishing (OIDC, no stored token).
- **Provenance:** SLSA provenance attestation, recorded in the Sigstore transparency log (log index 4164139499).

The candidate was packed by that run (`pnpm pack:cli -- --release`) and uploaded as the run artifact `cli-release-1.1.3`. Its `release.json` records:
- release mode;
- a clean working tree;
- a version not already on npm;
- `sourceCommit` `9e1f5619999dfa9576e827d26f0506a423d11ecb`.

Its SHA-512 integrity, which the registry reports for 1.1.3, is:

```text
sha512-V66SLpNGSC/bcO3jOqIRL/weVFbFDTKMP+o/LedDBTA2nKFEuQ78bi0zlpkCDshNfDwJDIL9dWZT8FcyZuuikw==
```

**What the package contains:**
- Five files: the standalone CLI, the package manifest, the README, the MIT license and the third-party notices.
- No workspace dependencies and no install scripts.
- The manifest lists the keywords `ombelle`, `ombelle-ui`, `react`, `components`, `tailwind`, `shadcn`, `cli` and `ui`, and the README has a section for AI coding agents.

**What the release changes:** a patch release, described in the [1.1.3 CHANGELOG entry](../../CHANGELOG.md). It changes the CLI only; no installed source changes.
- pnpm through corepack on Windows: the CLI reads corepack's `pnpm.cmd` shims and, with no pnpm launcher on PATH, runs pnpm through corepack when `packageManager` pins `pnpm@<version>`.
- Bare preset and recipe codes resolve at `https://ombelle-ui.com`. `https://ombelle-ui.vercel.app` keeps serving, so 1.1.2 and earlier keep working.
- npm keywords and the README section for coding agents.

No CLI command, flag, `--json` field, exit code, lock field or schema changes.

**Checks before publication:**
- **Foundation:** [run 46146835509](https://github.com/whritou/ombelle-ui/actions/runs/46146835509) passed on `9e1f5619`, the published commit, with `verify` green. Recorded in [foundation-run.json](foundation-run.json).
  - 6953 unit tests and 940 integration tests.
  - 1185 browser cases with no flaky case, and 467 specimen cases with 2268 audited specimens. The specimen cases include the one documented known failure, CAT-04.
  - 54 consumers.
- **Foundation extended:** [run 46152356895](https://github.com/whritou/ombelle-ui/actions/runs/46152356895) (scheduled, on `9e1f5619`) failed one of six jobs, `browser (site)`, with 2 of 225 tests. The same two had failed in the previous run (46019688679, on `205bf6cb`), since the blocks gallery (#207):
  - `site-shell.spec.ts` "header at 768 px": the Blocks header link made the page 772 px wide.
  - `site-blocks.spec.ts` "shows the install command for the published CLI": the test hardcoded `cli@1.1.0`, and the site showed 1.1.2.

  Both are website tests; neither involves the CLI package. They are fixed in [#221](https://github.com/whritou/ombelle-ui/pull/221), merged after publication so the publish ran on the commit Foundation verified. Locally on that branch, `site-shell.spec.ts` and `site-blocks.spec.ts` passed (55/55).

**Checks after publication** (Windows 11, Node 24.19.0, npm 11.19.0):
- `npm view @ombelle-ui/cli@1.1.3 dist.integrity` equals the integrity in the run's `release.json`, and `dist-tags.latest` is 1.1.3.
- `npm pack @ombelle-ui/cli@1.1.3` is byte-for-byte identical to the run's candidate tarball (`cmp`).
- A fresh script-disabled registry install ran `npm exec --offline -- ombelle --version` (1.1.3) and `--help`.
- `npx @ombelle-ui/cli@1.1.3 init --preset ps_7cca4bd460bbbd996abcf47cb07aa643@1 --dry-run --json` returned `status: planned`, with no warning, against production and wrote no file. It ran in a copy of the Vite fixture with a Tailwind global stylesheet. The code resolved at the default origin, `https://ombelle-ui.com`.

**Not run:**
- a non-dry-run `init` or `add` from the registry package into a fixture;
- the corepack pnpm path on Windows from the registry package (covered by the CLI tests in #218, not repeated after publication);
- macOS and Linux runs of the published package;
- the manual NVDA, VoiceOver, Safari and Firefox reviews (owner actions).
