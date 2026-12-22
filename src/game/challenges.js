const deal = () => {
  const t = clamp(Math.floor(have('best') / 700), 0, 12),
    roll = (l, seed) => {
      const r = seeded(seed)
      return l.map((f) => {
        const o = f(t),
          [k, n] = o[Math.floor(r() * o.length)]
        return { k, n, p: 0 }
      })
    }
  if (mem.day?.id !== span()) mem.day = { id: span(), list: roll(DAILY, span() * 77 + 3) }
  else if (mem.day.list.every((q) => q.done)) {
    const lap = (mem.day.lap || 0) + 1
    mem.day = { id: span(), lap, list: roll(DAILY, span() * 77 + 3 + lap * 7919) }
  }
  if (mem.week?.id !== weekOf()) mem.week = { id: weekOf(), full: 0, list: roll(WEEKLY, weekOf() * 131 + 9) }
}

const settle = () => {
  deal()
  let won = 0,
    chests = 0
  const did = []
  for (const w of ['day', 'week']) {
    const m = mem[w],
      was = m.list.every((q) => q.done)
    m.list.forEach((q, i) => {
      if (q.done) return
      const k = kinds[q.k],
        v = k.of(q.n)
      q.p = k.sum ? q.p + v : Math.max(q.p, v)
      if (q.p < q.n) return
      q.done = 1
      did.push({ ...q, r: PAY[w][i], w })
      won += PAY[w][i]
      mem.done++
    })
    if (!was && m.list.every((q) => q.done)) {
      const n = w === 'day' ? 1 : 3
      chests += n
      addBoxes(n, w === 'day' ? 0 : 1)
      if (w === 'day' && !m.lap) mem.week.full++
    }
  }
  if (did.some((q) => q.w === 'day') && mem.streak.last !== span()) {
    const n = span(),
      q = mem.streak
    q.n = q.last === n - 1 ? q.n + 1 : 1
    q.last = n
    q.best = Math.max(q.best, q.n)
    mem.stat.days++
  }
  return { won, did, chests }
}
