let trying = null

const owns = (id) => mem.buys.sets.includes(id)

const setOf = (id) => sets.find((q) => q.id === id)

const setOn = () => {
  const w = pickOf('wing')
  return w.set && w.set === pickOf('trail').set ? setOf(w.set) : null
}

const starter = sets.find((q) => q.starter)

const weekly = () => {
  const l = sets.filter((q) => !q.starter && !q.won)
  return l[Math.floor((span() + 3) / 7) % l.length]
}

const dressIn = (q) => {
  mem.look.wing = q.ball.id
  mem.look.trail = q.trail.id
  save()
}

const paidFor = (id) => {
  const q = setOf(id)
  if (!q || owns(id)) return false
  mem.buys.sets.push(id)
  if (q.starter) {
    mem.bank += STARTER_STARS
    mem.buys.calm = 1
  }
  mem.seen = [...(mem.seen || []), keyOf(wings, q.ball), keyOf(trails, q.trail)]
  trying = null
  track('set.buy', { id })
  dressIn(q)
  dress()
  return true
}

const STARTER_STARS = 3000

const tryOn = (q) => {
  mem.tried = [...new Set([...mem.tried, q.id])]
  save()
  trying = { q, used: false }
  track('set.try', { id: q.id })
  hide()
  reset()
  start()
}

const canTry = (q) => !owns(q.id) && (!mem.tried.includes(q.id) || canAd('gift'))
