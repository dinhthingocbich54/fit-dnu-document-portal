import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { existsSync } from 'node:fs'
import { once } from 'node:events'
import { createApp } from '../be/src/app.js'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const action = process.argv[2]
function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: command === 'npm' && process.platform === 'win32' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
if (action === 'install') {
  run('npm', ['ci'], 'fe')
} else if (action === 'test') {
  run(process.execPath, ['--test'], 'be')
} else if (['build', 'start', 'dev'].includes(action)) {
  if (!existsSync('fe/node_modules/vite/package.json')) {
    console.error('Cần chạy npm ci trong fe trước.')
    process.exit(1)
  }
  process.chdir('fe')
  if (action === 'build') {
    run(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit'], '.')
    run(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], '.')
  } else {
    const preview = action === 'start'
    if (preview && !existsSync('dist/index.html')) {
      console.error('Cần chạy build trước start.')
      process.exit(1)
    }
    const resolve = createRequire(new URL('../fe/package.json', import.meta.url)).resolve
    const vite = await import(pathToFileURL(resolve('vite')))
    const api = createApp()
    api.listen(4100, '127.0.0.1')
    await once(api, 'listening')
    const options = { host: '127.0.0.1', port: 5173, strictPort: true }
    try {
      const web = preview ? await vite.preview({ preview: options }) : await vite.createServer({ server: options })
      if (!preview) await web.listen()
      console.log('API http://127.0.0.1:4100 • Web http://127.0.0.1:5173')
      for (const signal of ['SIGINT', 'SIGTERM']) {
        process.once(signal, async () => {
          api.close()
          await web.close()
        })
      }
    } catch (error) {
      console.error(error)
      process.exit(1)
    }
  }
} else {
  console.error('node script/portal.mjs install|dev|test|build|start')
  process.exit(1)
}
