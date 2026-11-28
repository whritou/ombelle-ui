import { notFound } from 'next/navigation'
import { CatalogComponentEditor } from '../../../../editor/components/catalog-component-editor'
import { componentEditorDescription, editableComponents } from '../../../../editor/editable-components'
import { pageMetadata } from '../../../../site/seo'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const component = editableComponents.find(entry => entry.id === id)
  return component
    ? pageMetadata({ title: `${component.label} editor`, description: componentEditorDescription(component.label), path: component.href })
    : {}
}

export default async function ComponentEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const component = editableComponents.find(entry => entry.id === id)
  if (!component || component.id === 'button') notFound()
  return <CatalogComponentEditor key={component.id} component={component.id} name={component.label} />
}
