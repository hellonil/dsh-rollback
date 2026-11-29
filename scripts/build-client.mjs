import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const esbuild = process.argv[2] === undefined
  ? createRequire(import.meta.url)('esbuild')
  : createRequire(import.meta.url)(resolve(process.argv[2]))
const id = '@deepseek-ai/dsh-rollback'
const { outputFiles: [bundle] } = await esbuild.build({
  absWorkingDir: root,
  entryPoints: ['src/client.tsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  tsconfigRaw: { compilerOptions: { jsx: 'react-jsx' } },
  jsx: 'automatic',
  loader: { '.css': 'text' },
  external: ['react', 'react-dom', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives'],
})
await mkdir(resolve(root, 'lib'), { recursive: true })
await writeFile(resolve(root, 'lib/client.js'), `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${bundle.text}
    return module.exports;
  },
});\n`)
