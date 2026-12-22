const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const build = require('./build')
const { version } = require('../package.json')

const root = path.join(__dirname, '..')
const name = 'LetGo-' + version + '-itch.zip'
const zip = path.join(root, 'releases', name)

build(true)
fs.mkdirSync(path.dirname(zip), { recursive: true })
fs.rmSync(zip, { force: true })
const [tool, args] =
  process.platform === 'win32'
    ? ['tar', ['-a', '-cf', zip, '-C', path.join(root, 'dist'), '.']]
    : ['zip', ['-qr', zip, '.']]
execFileSync(tool, args, { cwd: path.join(root, 'dist') })
console.log('releases/' + name)
