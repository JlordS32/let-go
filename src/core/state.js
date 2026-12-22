let parts = [],
  shake = 0,
  stop = 0,
  pops = []

let slow = 1

let state = 'ready',
  clock = 0,
  deadAt = 0,
  fresh = false

let boot = !still,
  paused = false,
  count = 0,
  panel = null,
  tab = 'wing',
  board = 'race',
  mine = null,
  news = [],
  haul = { won: 0, up: 0, did: [], from: 0, to: 0, need: 40, best: 0 },
  gift = null

let notch = 0

let canShare = !!window.Phone,
  files = null
