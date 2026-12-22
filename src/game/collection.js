const closet = {
  wing: ['Balls', wings],
  trail: ['Trails', trails],
  aura: ['Auras', auras],
  rim: ['Outlines', rims],
  hat: ['Extras', hats],
  voice: ['Sounds', voices],
}

const asks = {
  best: (n) => 'Reach a height of ' + n,
  lanterns: (n) => 'Grab ' + n + ' stars in total',
  perfects: (n) => 'Get ' + n + ' Perfects in total',
  blazes: (n) => 'Set off nitro ' + n + ' times',
  runs: (n) => 'Play ' + n + ' runs',
  days: (n) => 'Finish a daily challenge on ' + n + ' days',
  s: () => 'Earn an S for timing',
  streak: (n) => 'Finish a daily challenge ' + n + ' days in a row',
  set: (id) => 'Part of the ' + setOf(id).name + ' set',
  egg: () => 'Win it in the shop',
  pull: () => 'Win it in the shop',
  with: (id) => 'Comes with the ' + setOf(id).name + ' ball',
  world: (n) => 'Reach ' + worlds[n].name + ' at ' + worlds[n].at,
}

const pool = (b) => prizes().filter((o) => (o.k === 'wing') === (b === 'ball') || o.q.rare === 4)

let booth = 'ball'

const prizes = () =>
    Object.entries(closet).flatMap(([k, [, l]]) =>
      l.filter((q) => q.need[0] === 'egg' || q.need[0] === 'pull').map((q) => ({ k, q })),
    ),
  eggs = () => prizes().filter((o) => !open(o.q)),
  price = () => PULL

const nearly = () =>
  [...mem.day.list, ...mem.week.list]
    .filter((q) => !q.done && q.p / q.n >= 0.2)
    .sort((a, b) => b.p / b.n - a.p / a.n)[0]

const have = (k) =>
  k === 'world'
    ? mem.far || 0
    : k === 'streak'
      ? mem.streak.best
      : k === 'best'
        ? Math.max(mem.swing || 0, ...mem.runs.map((q) => q.s))
        : mem.stat[k]

const shopKey = (q) =>
  (trails.includes(q)
    ? 't:'
    : auras.includes(q)
      ? 'a:'
      : rims.includes(q)
        ? 'r:'
        : voices.includes(q)
          ? 's:'
          : 'h:') + q.id

const pair = (id) => {
  const q = setOf(id)
  return [q.ball, q.trail]
}

const open = (q) => {
  if (q.need[0] === 'set') return owns(q.need[1])
  if (q.need[0] === 'pull') return mem.own.includes(shopKey(q))
  if (q.need[0] === 'with') return mem.own.includes(q.need[1])
  if (q.need[0] === 'egg') return mem.own.includes(q.id)
  return !q.need.length || !!mem.kept?.includes(q.name) || have(q.need[0]) >= q.need[1]
}

const pickOf = (k) =>
  (trying && { wing: trying.q.ball, trail: trying.q.trail }[k]) ||
  closet[k][1].find((q) => q.id === mem.look[k] && open(q)) ||
  closet[k][1][0]
