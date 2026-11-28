import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { normalizePublishedPreset } from '@ombelle/compiler'
import { styleFamilies } from '@ombelle/contracts'
import { builtinPresetCodes } from './builtin-presets'

describe('built-in preset codes', () => {
  it('has one code per style family', () => {
    expect(Object.keys(builtinPresetCodes).sort()).toEqual([...styleFamilies].sort())
    for (const entry of Object.values(builtinPresetCodes)) expect(entry.code).toMatch(/^ps_[0-9a-f]{32}@1$/)
    expect(new Set(Object.values(builtinPresetCodes).map((entry) => entry.code)).size).toBe(styleFamilies.length)
  })

  // A published code is immutable. When a built-in preset changes, this fails until it is published again.
  it.each(styleFamilies)('%s matches the catalog preset it was published from', async (family) => {
    const file = fileURLToPath(new URL(`../../../../../packages/catalog/src/presets/${family}.json`, import.meta.url))
    const preset = JSON.parse(readFileSync(file, 'utf8')) as { id: string; revision: number }
    const entry = builtinPresetCodes[family]
    expect({ id: preset.id, revision: preset.revision }).toEqual({ id: entry.presetId, revision: entry.revision })
    expect((await normalizePublishedPreset(preset)).hash).toBe(entry.presetHash)
  })
})
