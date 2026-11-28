import PresetEditor from '../../../preset-editor/components/preset-editor'
import { pageMetadata } from '../../../site/seo'

export const metadata = pageMetadata({
  path: '/editor/preset',
  title: 'Preset editor',
  description: 'Design a project theme in the browser: pick a style family, colors, radius and fonts, preview real components in light and dark, then install it with one command.',
})

export default function PresetEditorPage() {
  return <PresetEditor />
}
