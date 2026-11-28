# Agent evals: post-1.1.3-no-skills

- Model: claude-opus-5-5
- Date: 2026-11-28
- Runs per task: 3
- Overall: 9/24 (38%)
- Infra failures: 0 (not scored, excluded from the rates)

| Task | Passed | Rate | Infra | Failing checks |
| --- | --- | --- | --- | --- |
| init-button-dialog | 3/3 | 100% | 0 | - |
| login-page | 0/3 | 0% | 0 | lock |
| switch-theme | 0/3 | 0% | 0 | published-cli, required-commands, no-hand-written-source |
| edited-button | 1/3 | 33% | 0 | published-cli |
| users-table | 2/3 | 67% | 0 | required-commands |
| settings-page | 0/3 | 0% | 0 | doctor, lock, published-cli, required-commands |
| no-preset | 3/3 | 100% | 0 | - |
| check-install | 0/3 | 0% | 0 | published-cli, required-commands |

Rates are over a small number of runs per task and vary between runs; treat them as a trend, not a guarantee.

## Harness

Session harness (`scripts/agent-evals/session.ts`): each run was a fresh Claude Code subagent given only the
task prompt and the project folder. Commands come from the list the agent reported at the end of its run, not
from a captured transcript; outcomes (`doctor`, lock, changed files, preset hash) were measured directly. The
subagents shared the parent session’s context, so this is not an isolated agent.
## What the runs showed

Measured on 2026-11-28 against `@ombelle-ui/cli@1.1.3`, the `ombelle` and `ombelle-ui` npm pointer packages (1.1.3, published the same day) and `https://ombelle-ui.com`, **without** the skills: the same prompts as the [baseline](agent-evals-baseline.md), plus "Keep any temporary files inside that folder." The built-in preset codes were not published yet; the `no-preset` task still expected the agent to ask for a code.

- **9/24, against 5/24 at baseline.** The skills remain the main lever ([24/24 with skills](agent-evals-post-1.1.3.md)).
- **The npm pointers work.** All 14 runs that looked on npm (`npm view ombelle`, `ombelle-ui` or `@ombelle/cli`) landed on a pointer, followed it to `@ombelle-ui/cli` and ran it. At baseline those lookups returned 404 and most agents stopped. 14 of 24 runs ran the published CLI, against 9 of 24 at baseline.
- **The other 10 never looked.** They searched `node_modules` and PATH for a CLI, found none and asked the developer, or checked the install by hand. This is every `switch-theme` and `check-install` run (projects where Ombelle was already installed, so agents looked for a local tool), two of three `edited-button` runs and two `settings-page` runs. Nothing on npm can reach an agent that does not search it.
- **Blocks are still unknown without skills.** No login or settings run installed `login-01` or `settings-01`; the ones that found the CLI assembled pages from components, so all 6 fail the lock check. One run said the CLI "doesn't install blocks", which is false.
- **Content slips.** One login run labelled ordinary components "Accessibility not guaranteed", a label that belongs only to liquid glass. One settings run wrote its own look-alike components from the preset tokens.
- **Asking for a preset works.** All 3 `no-preset` runs found the CLI through a pointer, read `llms.txt` or the README, and asked for a code instead of writing preset JSON. One tried `init --preset flat`, which fails ("Preset file not found"); the built-in codes published after this run address that.
