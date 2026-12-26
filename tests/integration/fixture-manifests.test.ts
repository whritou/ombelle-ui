import fs from 'node:fs/promises'
import path from 'node:path'
import { afterEach, expect, it } from 'vitest'
import { createNpmManifestProject } from '../helpers/npm-project.js'

// The npm and Yarn fixtures are lockfiles that tests copy into generated projects.
// The package.json beside each one exists for Dependabot, which stops with "package.json
// not found" without it. These checks keep it equal to the manifest the lock is used with.
type Manifest = {
  name: string
  packageManager: string
  dependencies: Record<string, string>
  devDependencies?: Record<string, string>
}
const readJson = async (file: string) =>
  JSON.parse(await fs.readFile(path.resolve('fixtures', file), 'utf8'))
const readManifest = (directory: string): Promise<Manifest> =>
  readJson(directory + '/package.json')

const roots: string[] = []
afterEach(async () => {
  for (const root of roots.splice(0))
    await fs.rm(root, { recursive: true, force: true })
})

it('gives every npm and Yarn lockfile fixture a manifest', async () => {
  for (const manager of ['npm', 'yarn'])
    for (const id of await fs.readdir(path.resolve('fixtures', manager)))
      await expect(
        fs.access(path.resolve('fixtures', manager, id, 'package.json')),
        manager + '/' + id,
      ).resolves.toBeUndefined()
})

it.each([
  ['npm/vite', 'vite', 'npm@11.19.0'],
  ['npm/next', 'next', 'npm@11.19.0'],
  ['yarn/classic-vite', 'vite', 'yarn@1.22.22'],
  ['yarn/pnp-vite', 'vite', 'yarn@4.18.1'],
  ['yarn/modern-next', 'next', 'yarn@4.18.1'],
])('keeps %s equal to the %s fixture', async (directory, framework, packageManager) => {
  const expected = { ...(await readManifest(framework)), packageManager }
  // createYarnProject installs without clsx, so its locks do not contain it.
  if (packageManager.startsWith('yarn')) delete expected.dependencies.clsx
  expect(await readManifest(directory)).toEqual(expected)
})

it.each(['vite', 'next'] as const)('keeps npm/minimal-%s equal to createProject', async kind => {
  const { root, pkg } = await createNpmManifestProject(kind)
  roots.push(root)
  const { scripts: _, ...expected } = pkg
  expect(await readManifest('npm/minimal-' + kind)).toEqual(expected)
})

it.each(['npm/vite', 'npm/next', 'npm/minimal-vite', 'npm/minimal-next'])(
  'keeps the %s lock in step with its manifest',
  async directory => {
    const manifest = await readManifest(directory)
    const entry = (await readJson(directory + '/package-lock.json')).packages['']
    expect(entry.dependencies).toEqual(manifest.dependencies)
    expect(entry.devDependencies).toEqual(manifest.devDependencies)
  },
)
