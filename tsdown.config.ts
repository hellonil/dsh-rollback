import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const harnessSource = process.env.DSH_SOURCE_ROOT
if (!harnessSource) throw new Error('Set DSH_SOURCE_ROOT to a built DeepSeek Harness source checkout')
const { standardDecoratorPlugin } = await import(pathToFileURL(join(harnessSource, 'vitest.shared.ts')).href)

export default {
  entry: ['src/index.ts'],
  outDir: 'lib',
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  fixedExtension: false,
  outputOptions: { codeSplitting: false },
  dts: false,
  clean: false,
  deps: { alwaysBundle: ['zod'] },
  plugins: [standardDecoratorPlugin()],
}
