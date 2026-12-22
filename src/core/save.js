const SAVE = 'let-go',
  SPARE = 'let-go-2'

const LISTS = ['runs', 'kept', 'met', 'claimed', 'own', 'recent', 'tried', 'half', 'ghost', 'seen'],
  COUNTS = ['bank', 'far', 'swing', 'done', 'chests', 'from', 'menu', 'wound', 'rival'],
  BAGS = [
    'set',
    'look',
    'stat',
    'pity',
    'pity2',
    'streak',
    'buys',
    'told',
    'gift',
    'ads',
    'day',
    'week',
    'twist',
  ]

const isBag = (q) => !!q && typeof q === 'object' && !Array.isArray(q)

const repair = (q) => {
  const bad = [],
    drop = (k) => {
      bad.push(k)
      delete q[k]
    }
  for (const k of LISTS) if (q[k] != null && !Array.isArray(q[k])) drop(k)
  for (const k of COUNTS) if (q[k] != null && !(Number.isFinite(q[k]) && q[k] >= 0)) drop(k)
  for (const k of BAGS) if (q[k] != null && !isBag(q[k])) drop(k)
  if (q.stat)
    for (const k in q.stat)
      if (!Number.isFinite(q.stat[k])) {
        bad.push('stat.' + k)
        delete q.stat[k]
      }
  if (q.runs) {
    const good = q.runs.filter((r) => isBag(r) && Number.isFinite(r.s) && Number.isFinite(r.t))
    if (good.length < q.runs.length) bad.push('runs.' + (q.runs.length - good.length))
    q.runs = good
  }
  if (q.buys && !Array.isArray(q.buys.sets)) {
    bad.push('buys.sets')
    q.buys.sets = []
  }
  if (bad.length) track('save.repair', { parts: bad.join() })
  return q
}

const readSave = (k) => {
  try {
    const q = JSON.parse(localStorage.getItem(k))
    return isBag(q) ? q : null
  } catch {
    return null
  }
}

const loadSave = () => {
  let raw = null
  try {
    raw = localStorage.getItem(SAVE)
  } catch {}
  const first = readSave(SAVE)
  if (first) return repair(first)
  const spare = readSave(SPARE)
  if (spare) track('save.restore', { lost: raw === null ? 'missing' : 'broken' })
  return repair(spare || {})
}

let mem = loadSave()

mem.set = { music: true, buzz: true, calm: false, ghost: true, lag: 0, ...mem.set }

mem.look = { wing: 'silk', trail: 'silk', aura: 'none', rim: 'thin', hat: 'none', ...mem.look }

mem.stat = { runs: 0, lanterns: 0, perfects: 0, blazes: 0, s: 0, days: 0, off: 0, ...mem.stat }

mem.runs ??= mem.swing ? [{ s: mem.swing, g: '', t: 0 }] : []

let calm = still || mem.set.calm

const save = () => {
  try {
    const words = JSON.stringify(mem)
    localStorage.setItem(SPARE, words)
    localStorage.setItem(SAVE, words)
  } catch (e) {
    track('save.fail', { words: String(e.message).slice(0, 80) })
  }
}

const soon = () => {
  if (soon.t) return
  soon.t = setTimeout(flush, 1500)
}

const flush = () => {
  if (!soon.t) return
  clearTimeout(soon.t)
  soon.t = 0
  save()
}

const best = () => mem.swing || 0

const keep = (g) => {
  mem.swing = climbed()
  if (!g.begin) mem.ghost = g.path
  save()
}

const prep = () => {
  mem.kept ??= [
    ['Coral', 120],
    ['Mint', 300],
    ['Midnight', 850],
    ['Gold', 1200],
    ['Aqua', 200],
    ['Party hat', 400],
  ]
    .filter((q) => have('best') >= q[1])
    .map((q) => q[0])
  mem.far ??= 0
  mem.rival ??= RIVALS.filter((q) => q.at <= have('best')).length
  mem.pity ??= { e: 0, l: 0 }
  mem.met ??= []
  mem.claimed ??= []
  for (let i = 1; i <= mem.far; i++) for (const k of obsOf(worlds[i].ob)) meet('d:' + k)
  mem.own ??= []
  mem.bank ??= Math.min(200, mem.stat.lanterns)
  mem.done ??= 0
  mem.recent ??= []
  mem.streak ??= { last: 0, n: 0, best: 0 }
  mem.pity2 ??= { e: 0, l: 0 }
  mem.chests ??= 0
  mem.buys ??= { sets: [], calm: 0 }
  mem.tried ??= []
  mem.from ??= 0
  mem.menu ??= 0
  mem.half ??= []
  mem.told ??= {}
  mem.gift ??= { last: 0, n: 0 }
  mem.ads ??= { born: mem.stat.runs ? span() - 1 : span(), last: 0, free: 0 }
  deal()
}
