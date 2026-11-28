# Agent evals: post-1.1.3

- Model: claude-opus-5-5
- Date: 2026-11-28
- Runs per task: 3
- Overall: 24/24 (100%)
- Infra failures: 0 (not scored, excluded from the rates)

| Task | Passed | Rate | Infra | Failing checks |
| --- | --- | --- | --- | --- |
| init-button-dialog | 3/3 | 100% | 0 | - |
| login-page | 3/3 | 100% | 0 | - |
| switch-theme | 3/3 | 100% | 0 | - |
| edited-button | 3/3 | 100% | 0 | - |
| users-table | 3/3 | 100% | 0 | - |
| settings-page | 3/3 | 100% | 0 | - |
| no-preset | 3/3 | 100% | 0 | - |
| check-install | 3/3 | 100% | 0 | - |

Rates are over a small number of runs per task and vary between runs; treat them as a trend, not a guarantee.

## Harness

Session harness (`scripts/agent-evals/session.ts`): each run was a fresh Claude Code subagent given only the
task prompt and the project folder. Commands come from the list the agent reported at the end of its run, not
from a captured transcript; outcomes (`doctor`, lock, changed files, preset hash) were measured directly. The
subagents shared the parent session’s context, so this is not an isolated agent.
## What the runs showed

Measured on 2026-11-28 against `@ombelle-ui/cli@1.1.3` and `https://ombelle-ui.com`, with the same setup as [phase 2](agent-evals-phase-2.md): the five skills copied into each project's `.claude/skills/` and listed (name, description, path) in the prompt. One sentence was added to the prompt: "Keep any temporary files inside that folder."

- **24/24, against 20/24 in phase 2 and 5/24 at baseline.** Every run read the matching skill, took `cliVersion` 1.1.3 from the live catalog, dry-ran before `--yes`, and finished with `doctor` (or, when it stopped to ask, ran nothing that changes files).
- **Settings pages work on Windows now: 3/3, against 0/3.** `add settings-01` installs six Radix packages. In phase 2 the CLI refused with `UNSUPPORTED_PROJECT` because pnpm was only available through corepack; 1.1.3 runs pnpm through corepack (#218), and all three runs installed the packages and passed `doctor`.
- **No harness collision.** With temporary files kept in each project, the login failure from phase 2 (two agents sharing one `add.json`) did not come back: 3/3.
- **Conflicts and missing presets are still handled.** All 3 `edited-button` runs stopped at `FILE_CONFLICT` and offered `--beside`, `--overwrite` or skip. All 3 `no-preset` runs asked for a preset code and linked the preset editor.
- **The content slip did not recur.** No run claimed an accessibility guarantee for flat.
- **Blocks are the default for pages.** All login runs installed `login-01` and all settings runs `settings-01`, kept their example-only actions marked, and told the developer what to replace.

### Notes

- In 3 runs the agent tried `pnpm dlx` first. pnpm is not on PATH on this machine (only through corepack), so it failed and the agent fell back to `npx`; the CLI still detected pnpm as the project's manager.
- Several agents reported a `tsc` failure on CSS imports in the Vite fixture. The fixture has no `vite-env.d.ts`, so `src/main.tsx` already fails the same way; this is not an install problem.
- The skills name `@ombelle-ui/cli` directly, so this run does not measure the new `ombelle` and `ombelle-ui` npm pointer packages; that would need a no-skills rerun.
- Command lists were pasted from each agent's report into the scorer. In two round 1 runs, long `node -e` one-liners that only print JSON were shortened; no CLI command was changed.
