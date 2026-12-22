const fs = require('fs')
const http = require('http')
const path = require('path')
const build = require('./build')

const root = path.join(__dirname, '..')
const dist = path.join(root, 'dist')
const port = Number(process.env.PORT) || 5180
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' }

const rebuild = () => {
  try {
    build()
    console.log(new Date().toLocaleTimeString(), 'built')
  } catch (e) {
    console.error(e.message)
  }
}

let timer = null
rebuild()
for (const folder of ['src', 'assets'])
  fs.watch(path.join(root, folder), { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(rebuild, 120)
  })

http
  .createServer((req, res) => {
    const name = path.basename(new URL(req.url, 'http://localhost').pathname) || 'index.html'
    fs.readFile(path.join(dist, name), (error, data) => {
      res.writeHead(error ? 404 : 200, {
        'content-type': types[path.extname(name)] || 'application/octet-stream',
        'cache-control': 'no-store',
      })
      res.end(error ? 'Not found' : data)
    })
  })
  .listen(port, () => console.log('Play at http://localhost:' + port))
