let mem = {}

try {
  mem = JSON.parse(localStorage.getItem('let-go')) || {}
} catch {}

mem.set = { music: true, buzz: true, calm: false, ghost: true, lag: 0, ...mem.set }

mem.look = { wing: 'silk', trail: 'silk', aura: 'none', rim: 'thin', hat: 'none', ...mem.look }

mem.stat = { runs: 0, lanterns: 0, perfects: 0, blazes: 0, s: 0, days: 0, off: 0, ...mem.stat }

mem.runs ??= mem.swing ? [{ s: mem.swing, g: '', t: 0 }] : []

let calm = still || mem.set.calm

const save = () => {
  try {
    localStorage.setItem('let-go', JSON.stringify(mem))
  } catch {}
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
