const chores = []

const chore = (f, first) => (first ? chores.unshift(f) : chores.push(f))

const tidy = (ms) => {
  const t = performance.now()
  while (chores.length && performance.now() - t < ms) {
    const f = chores[0]
    let more = false
    try {
      more = f()
    } catch (e) {
      track('chore.fail', { words: String(e.message).slice(0, 80) })
    }
    if (!more) chores.splice(chores.indexOf(f), 1)
  }
}
