const WEEKDAYS = [
  { stars: 60 },
  { chests: 1 },
  { stars: 120 },
  { chests: 2 },
  { stars: 200 },
  { chests: 3 },
  { epic: 1 },
]

const giftReady = () => mem.stat.runs > 0 && mem.gift.last !== span()

const takeGift = () => {
  if (!giftReady()) return null
  track('gift.take')
  const q = WEEKDAYS[mem.gift.n % 7]
  mem.gift.last = span()
  mem.gift.n++
  mem.bank += q.stars || 0
  mem.chests += q.chests || 0
  save()
  return q
}

const greetDay = () => {
  if (state === 'ready' && !panel && !window.bot && giftReady()) show('gift')
}
