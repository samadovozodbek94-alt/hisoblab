import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const workerPath = resolve(projectRoot, 'dist/server/index.js')
const manifestPath = resolve(projectRoot, 'dist/.openai/hosting.json')

const [source, manifest] = await Promise.all([readFile(workerPath, 'utf8'), readFile(manifestPath, 'utf8')])
JSON.parse(manifest)

// A data URL forces ESM parsing even though the generated output has no package.json.
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
const workerModule = await import(moduleUrl)
assert.equal(
  typeof workerModule.default?.fetch,
  'function',
  `${pathToFileURL(workerPath)} must export default.fetch`,
)

console.log('Artifact is valid ESM and exports default.fetch')
assert.equal(JSON.parse(manifest).d1, 'DB')
for (const file of ['0000_progress.sql', '0001_academy.sql']) {
  const sql = await readFile(resolve(projectRoot, 'drizzle', file), 'utf8')
  assert.equal(await readFile(resolve(projectRoot, 'dist/drizzle', file), 'utf8'), sql)
}
const response = await workerModule.default.fetch(new Request('https://test.invalid/'), {})
assert.equal(response.status, 200)
assert.match(await response.text(), /<title>HisobLab 2\.4/)
if (process.argv.includes('--publish'))
  assert.ok(JSON.parse(manifest).project_id, 'Provide the registered Sites project ID before publishing')
