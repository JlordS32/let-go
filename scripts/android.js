const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const build = require('./build')
const { version } = require('../package.json')

const root = path.join(__dirname, '..')
const android = path.join(root, 'android')
const windows = process.platform === 'win32'

const store = process.argv.includes('--store')
const kind = store ? 'store' : 'full'

build(store)
const run = spawnSync(
  windows ? 'gradlew.bat' : './gradlew',
  ['--no-daemon', '-q', store ? 'assembleStoreDebug' : 'assembleFullDebug'],
  {
    cwd: android,
    stdio: 'inherit',
    shell: windows,
  },
)
if (run.status !== 0) process.exit(run.status || 1)

const name = 'LetGo-' + version.replace(/\.0$/, '') + (store ? '-store' : '') + '.apk'
fs.mkdirSync(path.join(root, 'releases'), { recursive: true })
fs.copyFileSync(
  path.join(android, 'app/build/outputs/apk', kind, 'debug', 'app-' + kind + '-debug.apk'),
  path.join(root, 'releases', name),
)
console.log('releases/' + name)
