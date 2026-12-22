const reset = () => {
  parts = []
  pops = []
  shake = stop = 0
  slow = 1
  G.init()
  air(0, 300, 0)
  state = 'ready'
  dress()
  folk = []
  isleHome.y = 0
}

const sameDay = (q) => new Date(q.t).toDateString() === new Date().toDateString()

const die = () => {
  if (state !== 'play') return
  air(0, 300, 0)
  state = 'dead'
  deadAt = clock
  fresh = G.score > best()
  const top = best()
  const was = Object.values(closet).flatMap(([, l]) => l.filter(open)),
    t = mem.stat,
    gr = graded()
  t.runs++
  t.combo = Math.max(t.combo || 0, G.comboTop)
  t.row = Math.max(t.row || 0, G.runTop)
  t.lanterns += G.lit.length
  t.perfects += G.marks[0]
  t.blazes += G.blazes
  if (gr === 'S') t.s++
  mine = { s: G.score, g: gr, t: Date.now(), d: 0 }
  mem.runs.push(mine)
  mem.runs.sort((a, b) => b.s - a.s)
  mem.runs = mem.runs.filter((q, i) => i < 10 || sameDay(q)).slice(0, 60)
  const from = mem.bank
  haul = settle()
  haul.best = top
  const usual = mem.recent.length > 2 ? mem.recent.reduce((a, b) => a + b, 0) / mem.recent.length : 0
  haul.up = usual && G.score > usual ? Math.min(60, 10 + Math.round((G.score / usual - 1) * 50)) : 0
  mem.recent = [...mem.recent, G.score].slice(-5)
  haul.won += haul.up
  mem.bank += G.lit.length + G.paid + haul.won
  haul.from = from
  haul.to = mem.bank
  haul.need = price()
  if (fresh) keep(G)
  save()
  mem.chests += G.chests
  save()
  news = [
    ...G.prizes,
    ...Object.values(closet).flatMap(([, l]) => l.filter((q) => open(q) && !was.includes(q))),
  ]
  dress()
  Object.assign(song, { i: 0, wait: 0, hit: -9, done: false })
  shake = 22
  buzz(90)
  tone(300, 45, 0.45, 'sawtooth', 0.14)
}

const press = (p, touch) => {
  wake()
  if (paused || panel) return
  if (count > 0) {
    G.held = true
    return
  }
  if (state === 'dead') {
    if (clock - deadAt < 0.4) return
    reset()
  }
  if (state === 'ready') start()
  G.down(p, touch)
}

const start = () => {
  wake()
  findNotch()
  boot = false
  document.body.classList.remove('boot')
  const p = G.p,
    g = G.hook
  G.sense = (p.x - g.x) * p.vy - (p.y - g.y) * p.vx >= 0 ? 1 : -1
  state = 'play'
  G.tide = Math.min(G.tide, H * 0.4 + 60)
  dress()
}

const offer = () => {
  const l = Object.keys(BUILD).filter((k) => G.lv(k) < 3),
    o = []
  while (o.length < 3 && l.length) o.push(l.splice(Math.floor(Math.random() * l.length), 1)[0])
  return o
}

const choose = (k) => {
  if (panel !== 'pick') return
  G.build[k] = G.lv(k) + 1
  G.hand = []
  const p = G.p,
    c = BUILD[k].c
  ring(p.x, p.y, 34, c)
  burst(p.x, p.y, 18, c, 520, 10)
  ;[0, 5, 9, 12].forEach((n, i) =>
    tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.35, 'triangle', 0.13, i * 0.05),
  )
  buzz(25)
  hide()
  resume()
  count = 1
}

const pickOne = () => {
  const o = offer()
  if (!o.length) return
  if (window.bot) {
    G.build[o[0]] = G.lv(o[0]) + 1
    return
  }
  G.hand = o
  G.shown = performance.now()
  paused = true
  air(0, 300, 0)
  ;[0, 7].forEach((n, i) => tone(659 * 2 ** (n / 12), 659 * 2 ** (n / 12), 0.25, 'triangle', 0.1, i * 0.08))
  show('pick')
}

const chip = (k, s = 96) => {
  const c = document.createElement('canvas')
  c.width = c.height = s * 2
  onto(c.getContext('2d'), () => {
    x.scale(s / 48, s / 48)
    disc(48, 48, 46, BUILD[k].c)
    x.translate(48, 48)
    x.lineCap = x.lineJoin = 'round'
    BUILD[k].draw()
  })
  return c
}

const pause = () => {
  if (state !== 'play' || paused) return
  paused = true
  count = 0
  air(0, 300, 0)
  show('pause')
}

const resume = () => {
  paused = false
  count = 1.5
  G.held = !!G.hook
}

const home = () => {
  paused = false
  count = 0
  hide()
  reset()
}

const hide = () => {
  panel = null
  $('veil').hidden = true
}

const goBack = () => {
  if (panel === 'pick') return true
  if (panel && panel !== 'pause') {
    hide()
    if (paused) show('pause')
    return true
  }
  if (panel === 'pause' || state === 'dead') {
    home()
    return true
  }
  if (state === 'play') {
    pause()
    return true
  }
  return false
}
