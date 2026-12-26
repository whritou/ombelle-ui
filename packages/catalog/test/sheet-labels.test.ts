// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { act, createElement as h, type ElementType } from 'react'
import { createRoot, type Root } from 'react-dom/client'

// Radix Dialog applies a caller's title id after mount, so the association is checked in a mounted sheet, not in server markup.
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
const roots: Root[] = []
afterEach(async () => {
  await act(async () => { for (const root of roots.splice(0)) root.unmount() })
  document.body.innerHTML = ''
})

describe.each(['radix', 'base'] as const)('Sheet %s edition', edition => {
  it('names and describes the dialog with its title and description, keeping their own ids', async () => {
    const { Sheet, SheetContent, SheetTitle, SheetDescription } = (edition === 'base'
      ? await import('../src/templates/base/sheet.js')
      : await import('../src/templates/sheet.js')) as unknown as Record<string, ElementType>
    const container = document.createElement('div')
    document.body.append(container)
    const root = createRoot(container)
    roots.push(root)
    await act(async () => {
      root.render(h(Sheet!, { defaultOpen: true }, h(SheetContent!, null,
        h(SheetTitle!, { id: 'settings' }, 'Settings'),
        h(SheetDescription!, { id: 'settings-help' }, 'Update your preferences.'))))
    })
    const dialog = document.querySelector('[role="dialog"]')!
    expect(document.querySelector('[data-slot="sheet-title"]')!.id).toBe('settings')
    expect(document.querySelector('[data-slot="sheet-description"]')!.id).toBe('settings-help')
    expect(dialog.getAttribute('aria-labelledby')).toBe('settings')
    expect(dialog.getAttribute('aria-describedby')).toBe('settings-help')
  })
})
