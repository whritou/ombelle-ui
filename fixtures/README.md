# Fixtures

`vite/` and `next/` are the base consumer projects. `fonts/`, `npm/`, `yarn/` and `bun/` hold variants of them, `npm/minimal-*` holds the locks of the small project in [`tests/helpers/projects.ts`](../tests/helpers/projects.ts), and [`shadcn/`](shadcn/README.md) holds generated shadcn projects.

## Manifests beside the npm and Yarn locks

Tests copy only the lockfile from `npm/*` and `yarn/*` into a project they generate. The `package.json` files there are for Dependabot, which fails with `package.json not found` when a lockfile has no manifest. [`fixture-manifests.test.ts`](../tests/integration/fixture-manifests.test.ts) fails when one no longer matches the project its lock is used with.

## Dependency updates

[`dependabot.yml`](../.github/dependabot.yml) requests security updates only. The versions are pinned to match the catalog and the recorded evidence, and `shadcn/` is unmodified generator output, so routine version updates are off.

- An update of a transitive dependency changes only lockfiles.
- An update of a direct dependency also changes the manifests. Dependabot does not make security updates for Bun and cannot read `bun.lockb`, so regenerate the four `bun/` locks by hand on that pull request. For `npm/minimal-*`, change the version in `tests/helpers/projects.ts` too.
