const fs = require('fs')
const path = require('path')
const build = require('../scripts/build')

const root = path.join(__dirname, '..')
const walk = (folder) =>
  fs.readdirSync(path.join(root, folder), { withFileTypes: true }).flatMap((f) => {
    const name = folder + '/' + f.name
    return f.isDirectory() ? walk(name) : [name]
  })

const problems = []
const code = ['src', 'scripts', 'tests'].flatMap(walk)
const words = ['AGENTS.md', 'README.md', 'CHANGELOG.md', ...walk('docs')]

for (const file of [...code, ...words]) {
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n')
  lines.forEach((line, i) => {
    if (code.includes(file) && /^\s*(\/\/|\/\*|<!--)|\s\/\/\s/.test(line))
      problems.push(`${file}:${i + 1} has a comment`)
    if (line.includes('\u2014')) problems.push(`${file}:${i + 1} has an em dash`)
  })
}

try {
  build()
} catch (e) {
  problems.push(e.message)
}

console.log(problems.length ? problems.join('\n') : 'Rules are fine')
process.exitCode = problems.length ? 1 : 0
