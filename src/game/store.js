let trying = null

const owns = (id) => mem.buys.sets.includes(id)

const setOf = (id) => sets.find((q) => q.id === id)

const worn = (q) => piecesOf(q).filter((o) => pickOf(o.k) === o.q).length

const setOn = () => {
  const l = Object.keys(PIECES)
      .map((k) => pickOf(k).set)
      .filter(Boolean),
    id = l.find((q, i) => l.indexOf(q) < i)
  return id ? setOf(id) : null
}

const setFull = () => {
  const q = setOn()
  return q && worn(q) === piecesOf(q).length ? q : null
}

const starter = sets.find((q) => q.starter)

const weekly = () => {
  const l = sets.filter((q) => !q.starter && !q.won)
  return l[Math.floor((span() + 3) / 7) % l.length]
}

const dressIn = (q) => {
  for (const o of piecesOf(q)) mem.look[o.k] = o.q.id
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
  mem.seen = [...(mem.seen || []), ...piecesOf(q).map((o) => keyOf(closet[o.k][1], o.q))]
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
