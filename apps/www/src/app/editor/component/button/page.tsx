import { ButtonEditor } from '../../../../editor/components/button-editor'
import { componentEditorDescription } from '../../../../editor/editable-components'
import { pageMetadata } from '../../../../site/seo'

export const metadata = pageMetadata({
  path: '/editor/component/button',
  title: 'Button editor',
  description: componentEditorDescription('Button'),
})

export default function ButtonEditorPage() { return <ButtonEditor /> }
