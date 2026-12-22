const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const build = require('./build')
const { version } = require('../package.json')

const root = path.join(__dirname, '..')
const android = path.join(root, 'android')
const windows = process.platform === 'win32'

if (!fs.existsSync(path.join(android, 'release', 'key.properties'))) {
  console.error('The store key is missing. See docs/publishing.md, "The key".')
  process.exit(1)
}

build(true)
const run = spawnSync(windows ? 'gradlew.bat' : './gradlew', ['--no-daemon', '-q', 'bundleStoreRelease'], {
  cwd: android,
  stdio: 'inherit',
  shell: windows,
})
if (run.status !== 0) process.exit(run.status || 1)

const name = 'LetGo-' + version + '.aab'
fs.mkdirSync(path.join(root, 'releases'), { recursive: true })
fs.copyFileSync(
  path.join(android, 'app/build/outputs/bundle/storeRelease/app-store-release.aab'),
  path.join(root, 'releases', name),
)
console.log('releases/' + name)
