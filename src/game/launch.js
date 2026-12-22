const SKIES = [
  ['#2a4aec', '#5c86ff'],
  ['#5b2f9e', '#ff8a6b'],
  ['#0d7fa8', '#5fd3c4'],
  ['#141a5c', '#4a55c8'],
]

const OPENERS = ['rocket', 'turbo', 'feather', 'magnet', 'jackpot', 'giant', 'touch']

const DARES = [
  ['perf', 3],
  ['boost', 2],
  ['clean', 10],
  ['row', 3],
]

const starts = () => clamp(mem.from || 0, 0, mem.far || 0)

const freshSky = () => {
  worlds[0].sky = SKIES[mem.stat.runs % SKIES.length]
}

const vary = () => {
  if (mem.stat.runs < 3 || G.begin) return
  const any = (l) => l[Math.floor(G.rand() * l.length)],
    [k, n] = any(DARES)
  G.quest = { k, n, v: 0, done: 0, pop: 0 }
  const g = G.pegs.find((q) => q.n === 3)
  if (g) g.kind = any(OPENERS)
}

const FIRST = [300],
  HEADSTART = [150, 400]

const climbed = () => G.score - G.begin

const showMenu = () => {
  const k = clamp(mem.menu || 0, 0, mem.far || 0)
  G.stage = G.from = k
  G.w = worlds[k]
}

const leapTo = (k) => {
  const was = G.stage
  G.stage = G.from = k
  G.w = worlds[k]
  if (was !== k) {
    G.from = was
    G.turn = 0
  }
  if (!k) return
  const o = -worlds[k].at * 10,
    move = (q) => {
      q.y += o
      if ('by' in q) q.by += o
    }
  G.begin = worlds[k].at
  G.pegs = G.pegs.slice(0, 1)
  G.pegs.forEach(move)
  move(G.p)
  G.cam += o
  G.tide += o
  G.sea += o
  G.top = o
  G.score = G.begin
  G.first = k
  G.hundred = Math.floor(G.begin / 100) + 1
  G.trail = []
  G.mark = best() ? G.begin + best() : 0
  G.old = []
  G.ask()
}
