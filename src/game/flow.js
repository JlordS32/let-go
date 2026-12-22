const reset = () => {
  parts = []
  pops = []
  shake = stop = 0
  slow = 1
  if (trying?.used) trying = null
  freshSky()
  G.init()
  showMenu()
  air(0, 300, 0)
  state = 'ready'
  dress()
}

const sameDay = (q) => new Date(q.t).toDateString() === new Date().toDateString()

const die = () => {
  if (state !== 'play') return
  track('run.end', { score: climbed(), secs: Math.round(G.time), place: G.stage, why: G.cause })
  speedNote()
  air(0, 300, 0)
  state = 'dead'
  deadAt = clock
  const more = G.second,
    top = twist ? twistBest() : best()
  fresh = twist ? twistOver(climbed()) && !more : !more && climbed() > top
  const was = Object.values(closet).flatMap(([, l]) => l.filter(open)),
    t = mem.stat,
    gr = graded()
  if (!more) t.runs++
  t.combo = Math.max(t.combo || 0, G.comboTop)
  t.row = Math.max(t.row || 0, G.runTop)
  t.lanterns += G.lit.length - (more?.lit || 0)
  t.perfects += G.marks[0] - (more?.marks || 0)
  t.blazes += G.blazes - (more?.blazes || 0)
  if (!more) {
    if (gr === 'S') t.s++
    mine = { s: climbed(), w: G.first, g: gr, t: Date.now(), d: 0 }
    if (!twist) mem.runs.push(mine)
  }
  mem.runs.sort((a, b) => b.s - a.s)
  mem.runs = mem.runs.filter((q, i) => i < 10 || sameDay(q)).slice(0, 60)
  const from = mem.bank
  haul = more ? { won: 0, did: [], chests: 0 } : settle()
  haul.best = top
  const usual =
    !more && !twist && mem.recent.length > 2 ? mem.recent.reduce((a, b) => a + b, 0) / mem.recent.length : 0
  haul.up = usual && climbed() > usual ? Math.min(25, 5 + Math.round((climbed() / usual - 1) * 20)) : 0
  if (!more && !twist) mem.recent = [...mem.recent, climbed()].slice(-5)
  haul.won += haul.up
  haul.gain = earned() + haul.won - (more?.gain || 0)
  mem.bank += haul.gain
  haul.from = from
  haul.to = mem.bank
  haul.need = price()
  if (fresh && !twist) keep(G)
  save()
  boxes().push(...G.boxes.slice(more?.chests || 0))
  mem.chests = mem.boxes.length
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
    if (clock - deadAt < 0.9 || watching) return
    if (breather() && watch('pause', reset)) return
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
  leapTo(twist ? 0 : starts())
  vary()
  bend()
  G.sense = (p.x - g.x) * p.vy - (p.y - g.y) * p.vx >= 0 ? 1 : -1
  state = 'play'
  track('run.start', { from: G.stage, twist: twist?.id || 'none' })
  if (trying) trying.used = true
  G.tide = Math.min(G.tide, H * 0.4 + 60)
  dress()
}

let shown = []

const offer = () => {
  const free = (w) =>
      Object.keys(BUILD).filter(
        (k) =>
          (k !== 'glass' || G.safe > 1) &&
          !BUILD[k].wild === !w &&
          G.lv(k) < (w ? 1 : 3) &&
          (BUILD[k].from || 0) <= (mem.far || 0),
      ),
    l = free(),
    wild = wilds(G) < 4 ? free(1) : [],
    rested = wild.filter((k) => !shown.includes(k)),
    from = [...rested, ...rested, ...rested, ...wild],
    o = []
  while (o.length < 2 && from.some((k) => !o.includes(k))) {
    const k = from[Math.floor(Math.random() * from.length)]
    if (!o.includes(k)) o.push(k)
  }
  shown = [...o, ...shown.filter((k) => !o.includes(k))].slice(0, 4)
  while (o.length < 3 && l.length) o.push(l.splice(Math.floor(Math.random() * l.length), 1)[0])
  return o
}

const take = (k) => {
  G.build[k] = G.lv(k) + 1
  if (k === 'glass') G.safe = 1
}

const earned = () => (G.lit.length + G.paid) * (1 + G.lv('glass')) * (G.twist ? 2 : 1)

const SWAP = 10

const swapCards = () => {
  if (G.lit.length + G.paid < SWAP || G.swapped) return
  G.paid -= SWAP
  G.swapped = true
  track('card.swap')
  G.hand = offer()
  G.shown = performance.now()
  climb5(3, 3, 0.16)
  show('pick')
}

const choose = (k) => {
  if (panel !== 'pick') return
  track('card.pick', { card: k, score: G.score })
  take(k)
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
    take(o[0])
    return
  }
  G.hand = o
  G.swapped = false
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

const home = () => leave(homeward)

const homeward = () => {
  paused = false
  count = 0
  twist = null
  hide()
  reset()
  greetDay()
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
  if (panel === 'pause') {
    bank()
    return true
  }
  if (state === 'dead') {
    home()
    return true
  }
  if (state === 'play') {
    pause()
    return true
  }
  return false
}
