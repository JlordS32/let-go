const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const from = (...p) => path.join(root, ...p)
const read = (...p) => fs.readFileSync(from(...p), 'utf8').replace(/\r\n/g, '\n')

const build = (store = process.argv.includes('--store')) => {
  const order = JSON.parse(read('src', 'order.json'))
  const found = fs
    .readdirSync(from('src'), { recursive: true })
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => f.endsWith('.js'))
  const forgotten = found.filter((f) => !order.includes(f))
  const missing = order.filter((f) => !found.includes(f))
  if (forgotten.length) throw new Error('Not listed in src/order.json: ' + forgotten.join(', '))
  if (missing.length) throw new Error('Listed in src/order.json but not found: ' + missing.join(', '))
  const script =
    '{\nconst MONEY = ' +
    !store +
    '\nconst VERSION = ' +
    JSON.stringify(JSON.parse(read('package.json')).version) +
    '\n' +
    order.map((f) => read('src', f).trim()).join('\n;\n') +
    '\n}'
  const parts = { style: read('src', 'style.css').trim(), script }
  const page = read('src', 'index.html').replace(/\{\{(style|script)\}\}/g, (_, k) => parts[k])
  fs.mkdirSync(from('dist'), { recursive: true })
  fs.writeFileSync(from('dist', 'index.html'), page)
  for (const f of fs.readdirSync(from('assets'))) fs.copyFileSync(from('assets', f), from('dist', f))
  return page.length
}

module.exports = build
if (require.main === module) console.log('dist/index.html', Math.round(build() / 1024) + ' KB')
