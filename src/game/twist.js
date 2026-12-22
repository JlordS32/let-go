const TWISTS = [
  {
    id: 'moon',
    name: 'Moon day',
    tip: 'You fall slowly',
    c: '#b9c8ff',
    d: 'M15 3a9 9 0 106 13.500A7.500 7.500 0 0115 3z',
  },
  {
    id: 'party',
    name: 'Strange stars',
    tip: 'Special stars all the way',
    c: '#ff9ae0',
    d: 'M12 2l2.600 6.200 6.700.5-5.100 4.400 1.600 6.600-5.800-3.600-5.800 3.600 1.600-6.600L2.700 8.700l6.700-.5z',
  },
  {
    id: 'spikes',
    name: 'Spike day',
    tip: 'Spikes everywhere',
    c: '#ff6b7d',
    d: 'M12 1l2.500 6.500L21 5l-2.500 6.500L23 14l-6.500 1.500L16 22l-4-5-4 5-.5-6.500L1 14l4.500-2.500L3 5l6.500 2.500z',
  },
  {
    id: 'quick',
    name: 'Fast day',
    tip: 'Every swing is quicker',
    c: '#ffdf3d',
    d: 'M14 1L4 14h7l-2 9L20 9h-7z',
  },
  {
    id: 'boost',
    name: 'Boost day',
    tip: 'Boost stars everywhere',
    c: '#ff9a3d',
    d: 'M12 2l9 9h-5v3h-8v-3H3zM8 16h8v5H8z',
  },
  {
    id: 'cards',
    name: 'Card storm',
    tip: 'A card every 400 points',
    c: '#7fe0ff',
    d: 'M4 5h10v15H4zM16 3h4v14h-4z',
  },
  {
    id: 'gold',
    name: 'Gold rush',
    tip: 'Gold stars everywhere',
    c: '#ffd21f',
    d: 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 110 12 6 6 0 010-12z',
  },
]

let twist = null

const todays = () => TWISTS[((span() % 7) + 7) % 7]

const twistBest = () => (mem.twist?.day === span() ? mem.twist.best : 0)

const bend = () => {
  G.twist = twist?.id || null
  if (!twist) return
  G.mark = twistBest()
  G.old = []
  if (twist.id === 'quick') G.build.quick = 2
  if (twist.id === 'spikes') G.toSpike = 1
  if (twist.id === 'party') G.toLeg = 2
  G.say(twist.tip, true, twist.c)
  Object.assign(G.words.at(-1), { x: 300, y: G.hook.y - 230, rate: 0.5 })
}

const twistOver = (s) => {
  const top = twistBest()
  mem.twist = { day: span(), best: Math.max(top, s) }
  return s > top
}

const twistCard = () => {
  const b = $('b-twist'),
    q = todays(),
    top = twistBest()
  b.hidden = !mem.stat.runs
  b.innerHTML = `<div class="cap"><i><svg viewBox="0 0 24 24"><path d="${q.d}" fill="${q.c}" fill-rule="evenodd"/></svg></i><strong>${q.name}</strong><em>${top ? top.toLocaleString() : 'Double stars'}</em></div>`
  b.setAttribute('aria-label', 'Play ' + q.name + '. ' + q.tip + '. Double stars.')
}
