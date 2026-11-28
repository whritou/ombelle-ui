import { accessibilityCaveatLabel, officialSnapshotOrigin } from '@ombelle/contracts'
import { publishedInstaller } from '../../snapshots/install-command'
import type { Installer } from './installer'

export type AgentRuleId = 'published-cli' | 'preset' | 'no-preset' | 'dry-run' | 'apply' | 'conflict' | 'unsupported' | 'doctor' | 'glass'

/** One rule a coding agent follows when installing Ombelle. `text` uses backticks for code. */
export type AgentRule = { id: AgentRuleId; text: string }

/** The single source of the install rules that llms.txt, the agents guide, the skill and the catalog JSON repeat. */
export function agentRules(installer: Installer = publishedInstaller): AgentRule[] {
  const cli = `${installer.packageName}@${installer.version}`
  return [
    {
      id: 'published-cli',
      text: `Run the published CLI with \`npx ${cli}\` (or the project's \`pnpm dlx\`, \`yarn dlx --quiet\` or \`bunx\` equivalent). Never run \`shadcn add\` and never hand-copy component source.`,
    },
    {
      id: 'preset',
      text: `Initialize with the preset code the developer gives you (\`init --preset ps_…@1\`), or with a preset JSON file they give you.`,
    },
    {
      id: 'no-preset',
      text: `If the developer gave no preset code or file but named a style family ("in the flat style"), initialize with that family's built-in preset code, listed under Style families in llms.txt and as \`families[].presetCode\` in the catalog JSON, and tell them which preset you used. If they named no style, ask for a code and point them to the preset editor at ${officialSnapshotOrigin}/editor/preset. Never write preset JSON yourself and never invent a code.`,
    },
    {
      id: 'dry-run',
      text: 'Run every command that writes files with `--dry-run --json` first, and show the developer the planned changes.',
    },
    {
      id: 'apply',
      text: 'Rerun the same command with `--yes` only when the dry run\'s `status` is `planned` (exit code 0) and no warning has `resolutions`. Agents have no TTY, so `--yes` is required.',
    },
    {
      id: 'conflict',
      text: 'On `FILE_CONFLICT`, or any warning with `resolutions`, stop and ask the developer. Offer `--beside <path>` (component files only) or `--overwrite <path>`, and never choose either yourself.',
    },
    {
      id: 'unsupported',
      text: 'When the dry run\'s `status` is `error`, read `error.code`, `error.message` and `error.nextAction`. On `UNSUPPORTED_PROJECT` or `UNSUPPORTED_RELEASE`, explain the message and its next action to the developer. Do not work around it.',
    },
    {
      id: 'doctor',
      text: 'Finish with `doctor --json` and report its result.',
    },
    {
      id: 'glass',
      text: `Liquid glass is labelled \`${accessibilityCaveatLabel}\` because its contrast depends on the backdrop. Say so whenever you offer it.`,
    },
  ]
}

/** The rules as a numbered Markdown list. */
export function agentRulesMarkdown(installer: Installer = publishedInstaller): string {
  return agentRules(installer)
    .map((rule, index) => `${index + 1}. ${rule.text}`)
    .join('\n')
}
