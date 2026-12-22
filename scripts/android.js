const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const build = require('./build')
const { version } = require('../package.json')

const root = path.join(__dirname, '..')
const android = path.join(root, 'android')
const windows = process.platform === 'win32'

build()
const run = spawnSync(windows ? 'gradlew.bat' : './gradlew', ['--no-daemon', '-q', 'assembleDebug'], {
  cwd: android,
  stdio: 'inherit',
  shell: windows,
})
if (run.status !== 0) process.exit(run.status || 1)

const name = 'LetGo-' + version.replace(/\.0$/, '') + '.apk'
fs.mkdirSync(path.join(root, 'releases'), { recursive: true })
fs.copyFileSync(
  path.join(android, 'app/build/outputs/apk/debug/app-debug.apk'),
  path.join(root, 'releases', name),
)
console.log('releases/' + name)
