# CLI release history

This is the dated record of every `@ombelle-ui/cli` release: what changed, what the website gates on, and what was verified after publication. It is append-only history. Statements about a "current" or "published" installer inside an entry describe that release's day, not today. The procedure for making a release is [cli-release.md](cli-release.md), and the version npm serves is `npm view @ombelle-ui/cli dist-tags`.

The `ombelle` and `ombelle-ui` npm pointer packages were published at 1.1.3 on 2026-11-28 by the owner (`ombelle`
npm identity, web authentication), from `c3fe264c` (`packages/npm-aliases/`). They claim the unscoped names coding
agents guess. Each has four files (`LICENSE`, `README.md`, `bin/pointer.js`, `package.json`), no dependencies and no
install scripts; its bin prints `npx @ombelle-ui/cli@1.1.3 <command>` and exits 1, and never runs the CLI. Verified
after publication: `latest` is 1.1.3 for both, the published `bin` is present, and `npx ombelle@1.1.3 add button` and
`npx ombelle-ui@1.1.3 add button` print the `@ombelle-ui/cli@1.1.3 add button` command and exit 1. npm's staged
publishing left a `0.0.0-stage` placeholder version on each name. `@ombelle/cli` stays unclaimed.

The 1.1.4 release is a patch that changes the packages the Radix edition installs. The CLI installs the current patch
and minor releases of 26 Radix packages (Dialog 1.3.5, Select 2.5.0, Slider 1.7.0 and Tooltip 1.5.0 among them); no
component file changes and the Base UI edition is unchanged. With Radix Dialog 1.3.5, a Sheet or Dialog whose title has
its own `id` keeps its accessible name. No command, flag, `--json` field, exit code, lock field or schema changes.
`@ombelle-ui/cli@1.1.4` was published on 2026-12-27 from `a5bee001`, where Foundation run 52031986988 and Foundation
extended run 52031989230 passed (its Postgres store suite did not run, for lack of test secrets), and is the `latest` tag, through `publish-cli.yml` with npm trusted publishing and a
provenance attestation (run 52133092862). No install command on the website needs a newer installer (`installRules` is
empty). Published first, then `pnpm version:set --published 1.1.4` (and `--check --published`) and deploy from `main`.
The registry tarball, its integrity, a fresh registry install, a production dry-run `init` and a real `init` and
`add sheet` in a Vite project were verified after publication. The `ombelle` and `ombelle-ui` pointer packages stay at
1.1.3 on npm. See [release evidence](evidence/npm-1.1.4-2026-12-27.md).

The 1.1.3 release is a patch that changes the CLI only; no installed source changes. The CLI finds pnpm through
corepack on Windows (it reads corepack's `pnpm.cmd` shims, and with no pnpm launcher on PATH runs pnpm through corepack
when `packageManager` pins `pnpm@<version>`), bare `ps_…@1` and `rc_…@1` codes resolve at `https://ombelle-ui.com`
(`https://ombelle-ui.vercel.app` keeps serving, so 1.1.2 and earlier keep working), and the npm manifest gains the
`ombelle` and `ombelle-ui` keywords and a README section for AI coding agents. No command, flag, `--json` field, exit
code, lock field or schema changes. `@ombelle-ui/cli@1.1.3` was published on 2026-11-28 from `9e1f5619`, where
Foundation run 46146835509 passed, and is the `latest` tag, through `publish-cli.yml` with npm trusted publishing and a
provenance attestation (run 46156032561). Foundation extended on the same commit (run 46152356895) failed one job,
`browser (site)`, on two website tests that had failed since the blocks gallery (#207): the header was 4 px too wide
at 768 px, and a block page test expected `cli@1.1.0`. Neither touches the CLI; both are fixed in #221, merged after
publication. No install command on the website needs a newer installer (`installRules` is empty). Published first,
then `pnpm version:set --published 1.1.3` (and `--check --published`) and deploy from `main`. The registry tarball,
its integrity, a fresh registry install and a production dry-run `init` were verified after publication. See
[release evidence](evidence/npm-1.1.3-2026-11-28.md).

The 1.1.2 release is a patch that changes installed source only, in the `pricing-01` block (`blocks/pricing-01.tsx`
and `blocks/pricing-01.css`, both editions): plans side by side line up, with every "Choose" button at the bottom of
its card at one height, and the Recommended badge keeps a gap and a space after the plan name. No command, flag,
`--json` field, lock field or schema changes; `ombelle update` refreshes an unedited `pricing-01`.
`@ombelle-ui/cli@1.1.2` was published on 2026-11-27 from `3783953a`, where Foundation run 45916687455 passed, and is
the `latest` tag, through `publish-cli.yml` with npm trusted publishing and a provenance attestation (run
45968367691). No install command on the website needs a newer installer (`installRules` is empty). Published first,
then `pnpm version:set --published 1.1.2` (and `--check --published`) and deploy from `main`. The registry tarball,
its integrity, a fresh registry install and a production dry-run `init` were verified after publication. See
[release evidence](evidence/npm-1.1.2-2026-11-27.md).

The 1.1.1 release is a patch that changes installed source only. Toolbar keeps readable text when a pressed item is
hovered, which fixes the 1.1.0 known issue (`toolbar.css` in flat, liquid glass, minimalist, neo-brutalism, ombelle
and papier), and the minimalist Native Select option list is readable in dark mode (`native-select.css` in minimalist).
No command, flag, `--json` field, lock field or schema changes; `ombelle update` refreshes unedited files.
`@ombelle-ui/cli@1.1.1` was published on 2026-11-26 from `c68d5618`, where Foundation run 45869029914 passed, and is
the `latest` tag, through `publish-cli.yml` with npm trusted publishing and a provenance attestation (run
45910380946). An earlier Foundation run on `937f1fbb` failed on a preset editor keyboard test race, fixed in the
release commit. No install command on the website needs a newer installer (`installRules` is empty). Published first,
then `pnpm version:set --published 1.1.1` (and `--check --published`) and deploy from `main`. The registry tarball,
its integrity, a fresh registry install and a production dry-run `init` were verified after publication. See
[release evidence](evidence/npm-1.1.1-2026-11-27.md).

The 1.1.0 release adds managed blocks: `login-01`, `settings-01`, `pricing-01` and `dashboard-01`, installed with
`ombelle add <block-id>` as managed files under `<components parent>/blocks/` and recorded in the lock's `artifacts`
with `kind: "block"` (no new lock field, `lockVersion` stays 1). `add`, `update` and `diff` accept block ids, `doctor`
gains a `blocks` check, and the notice codes `BLOCK_COMPONENT_EDITED` and `BLOCK_COMPONENT_MISSING` are new. Installed
source also changes for minimalist Input, whose focus is now a 3px rule. A 1.0 CLI keeps block records but cannot
install or update blocks. `@ombelle-ui/cli@1.1.0` was published on 2026-11-26 from `ab266f92`, where Foundation run
45790840319 passed, and is the `latest` tag, again through `publish-cli.yml` with npm trusted publishing and a
provenance attestation (run 45818392080). No install command on the website needs a newer installer (`installRules` is
empty); the website's blocks gallery ships after this release. Published first, then `pnpm version:set --published
1.1.0` (and `--check --published`) and deploy from `main`. Known issue: a hovered pressed Toolbar toggle in flat and
neo-brutalism dark mode shows about 1.21:1 text contrast. See [release evidence](evidence/npm-1.1.0-2026-11-26.md).

The 1.0.0 release freezes the 1.0 public contract and ships the 1.0 audit fixes (see the 1.0.0 CHANGELOG entry and
the [upgrade guide](upgrading-to-1.0.md)). The CLI gains `update`, `preset apply`, `preset show`, `info`, `doctor` and
`diff`, versioned `--json` output with coded notices, React 19 ranges, and recovery for interrupted applies; installed
source changes in glass CSS, `styles/ui-style.css` and the Data Table example. `@ombelle-ui/cli@1.0.0` was published
on 2026-11-24 from `517c6309`, where Foundation run 45485446635 passed, and is the `latest` tag. It is the first release
published from GitHub Actions with npm trusted publishing and a provenance attestation (`publish-cli.yml`, approved
through the `npm-release` environment). No install command on the website
needed a newer installer before it (`installRules` is empty). Published first, then `pnpm version:set --published 1.0.0`
(and `--check --published`) and deploy from `main`. The registry tarball, its integrity, a fresh registry install and a
production dry-run `init` were verified after publication. See [release evidence](evidence/npm-1.0.0-2026-11-24.md).

The 0.9.1 entry below records the tarball published from `d162ab30`. The 1.0 work that followed it was packed and published as 1.0.0, never as 0.9.1.

The 0.9.1 release fixes catalog styles and changes no contract: Meter frames only its plain bar and gives the ring
`data-mode="circle"`, Input OTP rings only the active slot, tab counts keep a gap from their label, Organic and
Retro futurism field-set legends sit inside the card, and a collapsed sidebar no longer opens tooltips hovered while
expanded. `compile()` output for unchanged inputs is byte-identical. Recipe format 1.0/2.0 and catalog/compiler
compatibility 0.1.0 remain, and no install command needs a newer installer. Publish first, then run
`pnpm version:set --published 0.9.1` (and `--check --published`) and deploy from `main`. The public installer is 0.9.1;
its registry tarball and a fresh registry install were verified after publication. See [release evidence](evidence/npm-0.9.1-2026-11-21.md).

The 0.9.0 release adds six catalog components (63 total): Sidebar, Navigation Menu,
Resizable, Data Table, Menubar and Prose, in all eight style families and both
editions, with recipes and component editors. Their install commands and the
recipe fields they use require CLI 0.9.0, and older installers reject recipes for
them; recipe format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain. The
website hides their install commands, and says some Liquid Glass components need
a newer installer, until the published installer is 0.9.0 (`minimumCli`). Publish
first, then run `pnpm version:set --published 0.9.0` (and `--check --published`)
and deploy from `main`. The public installer is 0.9.0; its registry tarball and a fresh registry install were verified after publication. See [release evidence](evidence/npm-0.9.0-2026-11-19.md).

The 0.8.3 release fixes two contrast failures. The Retro futurism Card description in a banded header
now takes the header text colour instead of the muted colour (about 1.1:1 on the sunset band in every
palette), and calendar days from the neighbouring month use the muted text colour at full opacity in
every family instead of the foreground at 60% opacity (3.8 to 4.5:1 on light palettes in five families).
Only the Retro futurism `card.css` and every family's `calendar.css` change; the preset schema,
recipe formats 1.0/2.0 and catalog/compiler compatibility 0.1.0 are unchanged, so the website needs
no new version gate.

The 0.8.2 release adds the Retro futurism style family (see [decision 0008](decisions/0008-retro-futurism-family.md))
and seven Retro futurism palettes in the preset editor. Retro futurism is a stable family for all
57 components; the preset schema gains `retro-futurism` in `styleFamily`, which older CLIs reject,
and the website and both editors offer it only once the published installer is 0.8.2
(`retroFuturismMinimumCli`). Its fonts (Exo 2, Michroma, Space Mono) were already in the registry,
so `fontFamilyId`, `headingFontFamilyId` and `monoFontFamilyId` are unchanged. Presets and recipes
that do not name retro-futurism compile to the same bytes as before. Recipe format 1.0/2.0 and
catalog/compiler compatibility 0.1.0 remain.

The 0.8.1 release adds the Organic style family (see [decision 0007](decisions/0007-organic-family.md)),
seven Organic palettes in the preset editor, and DM Mono in the font registry. Organic is a
stable family for all 57 components; the preset schema gains `organic` in `styleFamily` and
`dm-mono` in `monoFontFamilyId`, which older CLIs reject, and the website offers Organic and
DM Mono only once the published installer is 0.8.1. Presets and recipes that name neither
compile to the same bytes as before. Recipe format 1.0/2.0 and catalog/compiler compatibility
0.1.0 remain. The public installer is 0.8.1; its registry tarball matched the tested candidate byte for byte and a fresh install ran.

The 0.8.0 release adds the Papier style family (see [decision 0006](decisions/0006-papier-family.md)),
per-style palettes in the preset editor, and style fonts in both editors. Papier is a
stable family for all 57 components; the preset schema gains `papier` in `styleFamily`,
which older CLIs reject, and the website offers Papier only once the published installer
is 0.8.0. A Button recipe may carry `overrides.fontFamilyId` and a catalog recipe
`appearance.fonts`; the compiler imports each named registry font and adds its pinned
Fontsource package to the recipe's dependencies, so `add --recipe` plans the install.
Recipes without a font field, and presets that use no registry font, compile to the same
bytes as before. Recipe format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain.
The public installer is 0.8.0; its registry tarball and a fresh registry install
were verified after publication.

The 0.7.8 release adds font pairs: a preset can choose a display, body and code
font from 19 self-hosted Fontsource fonts (see [fonts](fonts.md)). A preset that
uses any of them declares preset format 1.1; every other preset stays 1.0 and
installs to the same bytes as before. `init` and `theme add` plan and install
the missing pinned font packages for such a preset, and nothing else. It adds no
component or recipe field; recipe format 1.0/2.0 and catalog/compiler
compatibility 0.1.0 remain. The hosted service must accept preset format 1.1
before the CLI is published, and the website holds back the install command of
a font preset until the published installer is 0.7.8. The public installer is
0.7.8; its registry tarball and a fresh registry install were verified after
publication.

The 0.7.7 release fixes installed styles and behaviour in all five families and
both editions: Pagination's current page on hover, Scroll Area padding, gutter
and wrapping, Carousel slide insets, the Toolbar More menu, Tooltip closing,
Item wrapping, the Number Input unit, Code Block's copy feedback and a Progress
circle inside a button. It adds no component, recipe field or format; recipe
format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain. The public
installer is 0.7.7; its registry tarball and a fresh registry install were
verified after publication.

The 0.7.6 release adds four catalog components (57 total): Password Field,
Carousel, Aspect Ratio and Toolbar. It also adds Form and FieldSet parts to
Field, Checkbox groups, Sheet snap points, Card actions, Slider values, circular
Progress and Meter, Code Block diffs, Tooltip shortcuts and the image Carousel,
every default unchanged. Their install commands and the recipe fields they use
require CLI 0.7.6; recipe format 1.0/2.0 and catalog/compiler compatibility
0.1.0 remain.

The 0.7.5 release adds eight catalog components (53 total): Toggle, Collapsible,
Scroll Area, Button Group, Item, Number Input, Color Picker and Code Block. It
also adds variants to Checkbox, Switch, Progress, Popover, Dialog, Alert Dialog
and Breadcrumb, every default unchanged. Their install commands and the recipe
fields they use require CLI 0.7.5; recipe format 1.0/2.0 and catalog/compiler
compatibility 0.1.0 remain.

The 0.7.4 release changes installed styles only: the narrow-screen fixes for
Calendar, Input OTP, Kbd, Command shortcuts, Badge, Table and the neo-brutalism
Tabs, the Avatar status dot, the Input Group and Pagination matched to their
design, and the ombelle menu highlight. It adds no component, prop or recipe
field; recipe format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain.
Projects get the new styles with CLI 0.7.4 on their next `add` or `theme add`.
Its registry tarball and a fresh registry install were verified after publication.

The 0.7.3 release adds sixteen catalog components (45 total) and new variants
across the catalog. Their install commands and the recipe fields they use require
CLI 0.7.3; recipe format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain.
Its registry tarball and a fresh registry install were verified after publication.

The 0.7.2 release adds six catalog components (29 total), their recipe editors,
and the new Tabs/Table/Alert/Card/Badge options. New APIs require CLI 0.7.2;
existing recipe format 1.0/2.0 and catalog/compiler compatibility 0.1.0 remain.
Its registry tarball and a fresh registry install were verified after publication.

## Catalog recipe release

The component editor uses recipe 2.0 for 28 catalog editors and recipe 1.0 for Button. CLI `0.6.0` introduced the original 22 recipe 2.0 editors; the six additions and new options require `0.7.2`. Verify the candidate can install both recipe formats from JSON and immutable codes. Run the catalog browser parity and foundation gates before updating the site's published installer version. Publish and smoke-test the compatible package before that website change.

Install the exact candidate in an independent project with lifecycle scripts disabled. Replace TARBALL with its absolute path:

| Manager | Candidate installation | Run the installed bin |
| --- | --- | --- |
| npm 11.19.0 | `npm install --ignore-scripts TARBALL` | `npm exec -- ombelle --help` |
| pnpm 11.25.0 | `pnpm add --ignore-scripts TARBALL` | `pnpm exec ombelle --help` |
| Yarn Classic 1.22.22 | `yarn add --ignore-scripts TARBALL` | `yarn run ombelle --help` |
| Yarn 4.18.1 | Copy the tarball into the project as `candidate.tgz`, disable scripts with `YARN_ENABLE_SCRIPTS=false`, then `yarn add --mode=skip-build @ombelle-ui/cli@file:./candidate.tgz` | `yarn run ombelle --help` |
| Bun 1.4.3 | `bun add --ignore-scripts TARBALL` | `bun run ombelle --help` |

The supported CLI runtime is Node 24.19.0 or newer Node 24; the candidate is also tested directly under Bun 1.4.3. Manager ownership of target applications remains independent from the installer package's manager. Review a plan with `--dry-run --json`, then explicitly apply with `--yes`. All target dependency installations disable lifecycle scripts.

## Publication gate

`@ombelle-ui/cli@0.2.0` was published on 2026-11-02 by npm identity `ombelle`, owner of the user-reserved `ombelle-ui` organization. Its registry tarball matched the tested candidate byte for byte (integrity `sha512-ikzam7qN…8uUVs4OSXlfhQ==`), but it exits 0 without output when run through a POSIX bin symlink (`npx`, `npm exec`, Bun on Linux and macOS). Windows shims and direct `node dist/main.js` were unaffected. Do not advertise 0.2.0.

`@ombelle-ui/cli@0.2.1`, which resolves its entry path through symlinks, was published on 2026-11-02 from `c9ba4c1` with a clean tree and is the `latest` tag. 0.2.0 is deprecated on npm with a pointer to 0.2.1. npm also lists `0.0.0-stage`, a two-file placeholder without bin or scripts that npm created during the first staged publication.

At the time of the 0.3.1 to 0.5.0 candidates: 0.3.1 adds the liquid-glass refraction filter component; 0.4.0 adds the `ombelle` style family, refreshes the flat, minimalist and neo-brutalism families and their built-in presets, and rebuilds both editors; 0.4.1 restyles the four stable families to their UI kits, adds the optional `shadowColor` preset colour and the new Button recipe fields, and adds Badge variants, Button `loading` and `icon-sm`, and `DialogHeader`; 0.5.0 adds Select, Radio Group, Dropdown Menu and Alert, makes every liquid glass component experimental, restyles liquid glass to its design kit with the material lab settings and starting presets, and adds the Button recipe glass overrides. 0.7.0 supports shadcn's Base UI (`base-*`) projects for themes and all 24 components, adopts shadcn's generated `lib/utils.ts`, and resolves other app-owned files with `--overwrite` or `--beside` ([decision 0005](decisions/0005-base-ui-edition.md)). The installer accepts catalog and compiler compatibility release 0.1.0 and recipe formats 1.0 and 2.0.

Release 0.5.0 in this order:

1. Publish `@ombelle-ui/cli@0.5.0` from the tested candidate and verify the registry integrity.
2. Run `pnpm version:set --published 0.5.0` (then `--check --published`) and commit it to `main`.
3. Deploy the website from `main`.

The website withholds liquid glass components, material presets and recipe glass overrides while its published installer is older than 0.5.0 (`glassMinimumCli`, `glassMaterialMinimumCli` and `glassContrastMinimumCli`), so deploying before step 2 keeps them gated. The built-in liquid glass preset changes value in 0.5.0; see [Upgrading from 0.4.x](components/liquid-glass.md#upgrading-from-04x).

Release 0.4.1 in this order:

1. Publish `@ombelle-ui/cli@0.4.1` from the tested candidate and verify the registry integrity.
2. Run `pnpm version:set --published 0.4.1` (then `--check --published`) and commit it to `main`.
3. Deploy the website from `main`.

0.4.1 has no version gate on the website. The website deploys from `main` on every merge, so it already publishes ombelle and neo-brutalism preset codes with `shadowColor` and recipe codes with the new Button fields. Installer 0.4.0 rejects those, and installs the other families with their 0.4.0 stylesheets, which differ from the preview. Publish 0.4.1 and complete step 2 promptly.

Release 0.4.0 in this order:

1. Publish `@ombelle-ui/cli@0.4.0` from the tested candidate and verify the registry integrity.
2. Run `pnpm version:set --published 0.4.0` (then `--check --published`) and commit it to `main`.
3. Deploy the website from `main`.

The website offers the `ombelle` family only when its published installer version is at least `ombelleMinimumCli` (0.4.0, in `apps/www/src/snapshots/install-command.ts`), so deploying before step 2 keeps Ombelle hidden. The refreshed flat, minimalist and neo-brutalism built-in presets are not gated: a website deployed from `main` before step 2 publishes codes for the refreshed presets while its commands still name the older installer, which installs them with its older family stylesheets, so the result differs from the website preview. Keep to the order above.

The website offers the `papier` family only when its published installer version is at least `papierMinimumCli` (0.8.0, in the same file), so deploying the website before CLI 0.8.0 is published keeps Papier hidden. A restored draft that already uses Papier keeps it selectable. See [Papier style family decision](decisions/0006-papier-family.md).

The website offers the `organic` family only when its published installer version is at least `organicMinimumCli` (0.8.1, in the same file), so deploying the website before CLI 0.8.1 is published keeps Organic hidden. A restored draft that already uses Organic keeps it selectable. See [Organic style family decision](decisions/0007-organic-family.md).

The website offers the `retro-futurism` family only when its published installer version is at least `retroFuturismMinimumCli` (0.8.2, in the same file), so deploying the website before CLI 0.8.2 is published keeps Retro futurism hidden. A restored draft that already uses Retro futurism keeps it selectable. See [Retro futurism style family decision](decisions/0008-retro-futurism-family.md).

Post-publication checks on 2026-11-02:

- The registry tarball is byte-for-byte identical to the candidate (integrity `sha512-TAkxY7UE…BDJFxJQ==`).
- On Linux (WSL Ubuntu, Node 24.19.0), `npx @ombelle-ui/cli@0.2.1 --help` prints help, while 0.2.0 exits 0 with no output.
- On production (`https://ombelle-ui.vercel.app`, Neon `main` branch initialized explicitly), a labelled smoke-test preset `ps_7cca4bd460bbbd996abcf47cb07aa643@1` and recipe `rc_b511c3b46cf3293bf58491e0839ddf48@1` were published. In a fresh npm Vite-shaped project on Linux, `npx @ombelle-ui/cli@0.2.1` planned `init` without writes, applied `init` and `add --recipe` by code, and a later ordinary `add input` kept `ui-preset.json` unchanged; the lock records the official origin, both codes and their hashes.
- After a production redeploy of the same commit, both codes returned byte-identical responses.

`@ombelle-ui/cli@0.3.0` was published on 2026-11-04 from `a9e56fc` and is the `latest` tag; its registry integrity `sha512-3YPRTtPy…HeQgSXBrZjYkw==` matches the tested candidate. The candidate's `release.json` records `workingTreeDirty: true` only because the Windows build rewrote three generated files with LF line endings; their content was unchanged. 0.3.0 adds recipe color overrides and the hover/pressed catalog styles; 0.2.1 rejects recipes that use colors.

`@ombelle-ui/cli@0.3.1` was published on 2026-11-04 from `4c0563d`, built in a clean worktree (`workingTreeDirty: false`), and is the `latest` tag; its registry integrity `sha512-oTZ/4Hlu…LzdsQ==` matches the tested candidate. It adds the liquid-glass refraction filter component and its `add` notice.

`@ombelle-ui/cli@0.4.0` was published on 2026-11-04 from `0040a61` (the merge of PR #50), built in a clean worktree (`workingTreeDirty: false`), and is the `latest` tag; its registry integrity `sha512-dlQSyY9L…F1QU6A==` matches the tested candidate. Before publication the packed candidate installed with lifecycle scripts disabled, printed help, and planned an `init` dry run with the built-in ombelle preset without writing files; after publication `npx @ombelle-ui/cli@0.4.0 --help` ran from the registry. `pnpm check:foundation` was not completed for this release on the Windows release machine (no native Bun, `tar` fails on the D: path); see [ADR 0004](decisions/0004-ombelle-family.md). It adds the `ombelle` style family and refreshes the flat, minimalist and neo-brutalism families and built-in presets.

`@ombelle-ui/cli@0.4.1` was published on 2026-11-05 from `bea58a4` (the head of PR #63, merged as `cc53a1a`), built in a clean worktree (`workingTreeDirty: false`), and is the `latest` tag; its registry integrity `sha512-w8ZzyGlI…F/xklg==` matches the tested candidate. Before publication the packed candidate installed with lifecycle scripts disabled, printed help, and planned an `init` dry run with the built-in ombelle preset, which sets `shadowColor`, without writing files. `pnpm check:foundation` was not completed on the Windows release machine, as for 0.4.0. It restyles the four stable families to their UI kits and adds `shadowColor`, the new Button recipe fields, Badge variants, Button `loading` and `icon-sm`, and `DialogHeader`.

`@ombelle-ui/cli@0.5.0` was published on 2026-11-06 from `04d106d` (the merge of PR #82), built in a clean worktree (`workingTreeDirty: false`), and is the `latest` tag; its registry integrity `sha512-/lOhcC/E…L5e6qwZHw==` matches the tested candidate. Before publication the packed candidate installed with lifecycle scripts disabled, printed help, and planned `init` dry runs with the built-in ombelle and liquid glass Cristal presets without writing files; after publication `npx @ombelle-ui/cli@0.5.0 --help` ran from the registry. `pnpm check:foundation` was not completed on the Windows release machine, as for 0.4.x. It adds Select, Radio Group, Dropdown Menu and Alert, makes every liquid glass component experimental, restyles liquid glass to its design kit with the material lab settings and starting presets, and adds the Button recipe glass overrides.

`@ombelle-ui/cli@0.6.0` was published on 2026-11-06 from `1a550db` with the npm `latest` tag. The registry integrity matched the tested tarball (`sha512-/tUHdylZlneme…2WwOsbQ==`). The tarball installed Button 1.0 and a customized Liquid Glass Card 2.0 from JSON and local immutable codes in a standalone npm fixture with lifecycle scripts disabled. A fresh registry install printed CLI help. The pack manifest reports a dirty working tree because of a preexisting untracked local directory. Tracked sources matched the commit.

`@ombelle-ui/cli@0.7.0` was published on 2026-11-07 from `4635ed1` (the merge of PR #91), built in a clean worktree (`workingTreeDirty: false`), and is the `latest` tag; its registry integrity `sha512-WoM2QGp/…aC1xdUPQ==` matches the tested candidate byte for byte. Before publication the packed candidate installed with lifecycle scripts disabled, printed help, and, on a copy of the shadcn `base-nova` Next.js fixture, applied `theme add` (recording the Base UI edition), stopped `add button` on shadcn's `button.tsx` with exit code 4, and planned `add button --beside` without writes. After publication `npx @ombelle-ui/cli@0.7.0 --help` ran from the registry. `pnpm check:foundation` was not completed on the Windows release machine (no native Bun, `tar` fails on the D: path); Base UI consumers were verified with `pnpm test:base-consumers` and `pnpm test:editions`.

`@ombelle-ui/cli@0.7.1` was published on 2026-11-08 from `2d0510b` with the npm `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-piZhdP/5TFjMXlckqaMiL7WNV96i72/YGxqNrdoqTd/kRsxAcBOF3z5Brs6s6OR1HLi/4z7eXFDpQ5V/wzxbQg==`). The candidate passed 29 release checks and default production builds in plain Vite, shadcn Radix Vite, and shadcn Base UI Vite consumers; both Radix consumers installed all 23 downloaded recipes, and all three reapplied their preset as a no-op. A fresh registry-backed `npm exec --package=@ombelle-ui/cli@0.7.1 -- ombelle --help` succeeded after publication. The pack manifest reports a dirty working tree only because of a preexisting untracked local directory; tracked sources matched the release commit. Catalog/compiler compatibility remains 0.1.0 and recipe formats remain 1.0/2.0. The full foundation gate was not run for this patch; see [the original investigation and follow-up checks](evidence/real-world-installations-2026-11-08.md).

`@ombelle-ui/cli@0.9.1` was published on 2026-11-21 from `d162ab30` (the merge of PR #183, the release-prep commit) with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-pyBNjd9ak80t+6eBy4jEkK6shdpRaTQLO2qFVWL5drtoZBj4+0WAv4CqHaUBJ5HZmwWLdWKX9TaR0466QVnIxg==`). See [the npm 0.9.1 evidence](evidence/npm-0.9.1-2026-11-21.md).

`@ombelle-ui/cli@0.9.0` was published on 2026-11-19 from `405b10b9` (the merge of PR #173, the release-prep commit) with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-9oxfEqZh8dvPkAW6vxUhRZ9B1fA6Q380Zl/Sv6e2MOC+6RqFi9ak3TD8qHiXyl2A8ORqpKza3NWOYBuLcSRFAg==`). See [the npm 0.9.0 evidence](evidence/npm-0.9.0-2026-11-19.md).

`@ombelle-ui/cli@0.8.3` was published on 2026-11-17 from `0187850f` (the merge of PR #169, the release-prep commit) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-ND1I0ma1ty+HD+jUPqL5hVlJ+x2tHGl4tZuHGSoPmP+BrjTpqBXpalqSnNyHo+u6DGzmuaEaP5WqoOl37u1GYw==`). See [the npm 0.8.3 evidence](evidence/npm-0.8.3-2026-11-17.md).

`@ombelle-ui/cli@0.8.2` was published on 2026-11-17 from `decd28ef` (the merge of PR #165, the release-prep commit) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-QLmUYyhWvLyN1exCz/NOCPEnYLLn8V3lX2QLhSHO1mYdLPh7ikCRO8d0vsZgwXCfbJv+kK2yQGE4dP3dnscFDA==`). See [the npm 0.8.2 evidence](evidence/npm-0.8.2-2026-11-17.md).

`@ombelle-ui/cli@0.8.1` was published on 2026-11-16 from `69023e01` (the merge of PR #158, the release-prep commit) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-WL+XQSb2StvfhIvAQnvbaDRHyBoXA3cjpl6fA+IpGrp+WMaoLbW/XjTL/B5puuP9ABw+saa4syNPsX0iNYI4CQ==`). See [the npm 0.8.1 evidence](evidence/npm-0.8.1-2026-11-16.md).

`@ombelle-ui/cli@0.8.0` was published on 2026-11-15 from `c7109c5c` (the merge of PR #144, the release-prep commit) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-Y87e6Jm39UkjU0VQzIUl/CHaI7mokfvaKFEsKpeLCvYRzMoJM6y40FKZgr4NoHq+Ke5GJeqEUPnrNCLI64xpCQ==`). The candidate installed under npm and pnpm with lifecycle scripts disabled and printed its help; a dry-run and an applied `init` with a Papier preset using its editor fonts, and `add` of five components, succeeded in an npm-managed project. The Yarn and Bun checks, the packed-CLI suite and the Papier consumer apps were not run. A fresh script-disabled registry install ran `npm exec -- ombelle --help` successfully. The candidate was packed from a clean tree. See [release evidence](evidence/npm-0.8.0-2026-11-15.md).

`@ombelle-ui/cli@0.7.8` was published on 2026-11-14 from `c0f43ee6` (the release-prep commit of PR #132, merged as `d90c8949`) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-3rHd5Wh3zLmu7N0W3ugkKHYtXW/jpRV2ez8DolL40LbfI8bsjRCNJdBc+Vv4Gkh9QDL1nxcfh/SDHh70toJUmw==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. The candidate was packed from a clean tree. See [release evidence](evidence/npm-0.7.8-2026-11-14.md).

`@ombelle-ui/cli@0.7.7` was published on 2026-11-14 from `6c499ed9` (the release-prep commit of PR #130) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-rUsxGWHpOc25/BlD1zeR42Q3pdYqtbTpzpbrs9qCkKZ8rHHimssMXvItXbxFqQ2Enum51VXYsKNeKsMAakxDPg==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. The candidate was packed from a clean tree. See [release evidence](evidence/npm-0.7.7-2026-11-14.md).

`@ombelle-ui/cli@0.7.6` was published on 2026-11-13 from `3c1c2122` (the release-prep commit of PR #126, merged as `ee6fdc49`) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-7uLNqtu1zmKjYaxhgpzZ1PH8ng9sUfPNLn+5AY5Id9S25n3Vj5MhVvfHq9kZdyjhWA8+LbHScxYC7G1gsJAsng==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. The candidate was packed from a clean tree. See [release evidence](evidence/npm-0.7.6-2026-11-13.md).

`@ombelle-ui/cli@0.7.5` was published on 2026-11-13 from `492cf14c` (the merge of PR #121) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-O9eUbZWL/BiYvTxrC2wOaGpU7/OcxP3CI29V6Bxw0bowMIx98Cb26zZ9Abi1U8RNTiUAbPXUB/cNqpUyPdGc9A==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. Tracked sources matched the merge commit; the pack manifest reports a dirty tree only because of the preexisting untracked `.claude/` directory. See [release verification](evidence/npm-0.7.5-2026-11-13.md).

`@ombelle-ui/cli@0.7.4` was published on 2026-11-11 from `94b5a3e` (the merge of PR #113) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-8eQzUetwKpTgxcHoyPG0kkbCgyoFOq9ZTsvjDIskIOaNyytDFCxRMPxmHMmYBPiso53PlUxbr5/jFZYPzRlopQ==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. Tracked sources matched the merge commit; the pack manifest reports a dirty tree only because of the preexisting untracked `.claude/` directory. See [release verification](evidence/npm-0.7.4-2026-11-11.md).

`@ombelle-ui/cli@0.7.3` was published on 2026-11-11 from `c319f1c` (the merge of PR #110) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-MkP4UuQsftLx3ymSVdXiqqAVu+EbbMOwJuiLQzBblvwy8dceKvbjKzWWS0SnXq3sDHh1eldTq/Ofni+BT5+X4w==`). The candidate passed 7 of the 10 standalone release checks; the 3 Bun checks were not run, because Bun was not installed. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. Tracked sources matched the merge commit; the pack manifest reports a dirty tree only because of the preexisting untracked `.claude/` directory. See [release verification](evidence/npm-0.7.3-2026-11-11.md).

`@ombelle-ui/cli@0.7.2` was published on 2026-11-09 from `79dce7d` (the merge of PR #97) by npm identity `ombelle` with the `latest` tag. Its registry tarball is byte-for-byte identical to the tested candidate (integrity `sha512-gsdc34nEygMawVplPylcqC7r5Z3NJ4fuRu2RvMwCzlDlAWymUrL1s8G757zlAEfOK9rqez+sAt1NNLzyfvVFfA==`). The candidate passed all 10 standalone release checks and 22 expansion scenarios: the six new components and five variant APIs installed in both editions, with recipe installs verified for Radix and the documented Base UI recipe guard preserved. A fresh script-disabled registry install ran `npm exec --offline -- ombelle --help` successfully. Tracked sources matched the merge commit; the pack manifest reports a dirty tree only because of the preexisting untracked `.claude/` directory. See [release verification](evidence/npm-0.7.2-2026-11-09.md).

At 0.7.7 code pages and Get code used `@ombelle-ui/cli@0.7.7` commands for all catalog editors; they now use the version in `apps/www/src/snapshots/install-command.ts`. The runner table below records the 0.2.1 verification. Editor export panels for downloaded preset and recipe JSON files use the same npx runner, run from the folder containing the file.

## Verified public runners

Measured on 2026-11-02 on Linux (WSL Ubuntu, Node 24.19.0) against the public registry, from an empty directory, with `--help` and a dry-run `init --preset ps_7cca4bd460bbbd996abcf47cb07aa643@1 --cwd APP --dry-run --json` against production. Every dry run returned `status: planned` and wrote nothing.

| Runner | Version | Command |
| --- | --- | --- |
| npx | npm 11.17.0 | `npx @ombelle-ui/cli@0.2.1` |
| pnpm | 11.25.0 | `pnpm dlx @ombelle-ui/cli@0.2.1` |
| Bun | 1.4.3 | `bunx @ombelle-ui/cli@0.2.1` (measured as the equivalent `bun x`) |
| Yarn | 4.18.1 | `yarn dlx --quiet @ombelle-ui/cli@0.2.1` |

Yarn 4 refuses package versions younger than its `npmMinimalAgeGate` (1440 minutes by default) with `YN0016 … are quarantined`, so `yarn dlx` works from 24 hours after each publication (from 2026-11-03T17:19Z for 0.2.1). The Yarn row was measured with `YARN_NPM_PREAPPROVED_PACKAGES=@ombelle-ui/cli`. Without `--quiet`, `yarn dlx` prints its own resolution lines on stdout before the CLI output, which breaks `--json` parsing. Yarn Classic has no `dlx`.
