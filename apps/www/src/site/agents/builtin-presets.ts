import type { StyleFamily } from '@ombelle/contracts'

export type BuiltinPresetCode = {
  /** The built-in preset in `packages/catalog/src/presets/<family>.json`. */
  presetId: string
  revision: number
  /** A published, immutable snapshot of that preset on the official service. */
  code: string
  /** The snapshot's preset hash; the test recomputes it from the catalog preset. */
  presetHash: string
}

/**
 * One published code per style family, so an agent can initialize "in the flat style" without asking for a code.
 * Each was published once from the catalog preset with `POST /api/v1/presets` on 2026-11-28. A code is immutable:
 * when a built-in preset changes revision, publish it again and replace the entry (builtin-presets.test.ts fails
 * until then).
 */
export const builtinPresetCodes: Record<StyleFamily, BuiltinPresetCode> = {
  flat: { presetId: 'builtin-flat', revision: 1, code: 'ps_cd3b4e45afdb6c025f30d68be87e1831@1', presetHash: '7f67582cf9993de917f699fe5068e45a9b888b2d763e65009597ee3e6d9258b4' },
  minimalist: { presetId: 'builtin-minimalist', revision: 1, code: 'ps_9389988ff3547a453093ae0e88e50afa@1', presetHash: '13cbfd1cf32efbbf13588c6e1866d48bc5b527d744bd878341fa5db02d845280' },
  'neo-brutalism': { presetId: 'builtin-neo-brutalism', revision: 1, code: 'ps_8a99b223fb0cd9c3ff508dc5fdb2a4eb@1', presetHash: 'ab6cdeb16f9f007c63a19360414d53b295968f3e9d59748dc1338aff6a638da4' },
  ombelle: { presetId: 'builtin-ombelle', revision: 1, code: 'ps_10e0abc6e6fd5a8dfa580b056aa5d798@1', presetHash: '1a338e6e83842182b4922ab8dd8498166f23fd29abe97ae1296c34aba629e3d2' },
  organic: { presetId: 'builtin-organic', revision: 1, code: 'ps_33a8a2aaf996ebb816742b2f54e082bd@1', presetHash: '6c509df35b8fe0ecc94041566848f9afed2a77f10302db45bc908f17dbd23af5' },
  papier: { presetId: 'builtin-papier', revision: 1, code: 'ps_bf86e17bc08771049929ed33982394c4@1', presetHash: 'dbaa608e7dc1765c26a36e7170d4db0669484aa4c332c4848facea9e2a8a723c' },
  'retro-futurism': { presetId: 'builtin-retro-futurism', revision: 1, code: 'ps_86b4de8a891e5a15a51bf07a705d89da@1', presetHash: '21ff40d14bccbe2e729b35001bcac86ff2569e7e13b95dfbc71b21cf7eb57f79' },
  'liquid-glass': { presetId: 'builtin-liquid-glass', revision: 1, code: 'ps_2fd635e7b5dcaf12476d672fcb7c24d9@1', presetHash: '6aeecd410e0f2e8a0e2db274e9a52ac3fda08f4c429d542e6d7ebd25f15a8679' },
}
