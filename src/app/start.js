track('app.start', { runs: mem.stat.runs, far: mem.far || 0 })

prep()

fit()

reset()

greetDay()

addEventListener('resize', () => {
  fit()
  if (state === 'ready') reset()
})

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    track('app.hide', { state })
    pause()
    flush()
    stash()
    ac?.suspend()
  } else {
    track('app.show')
    ac?.resume()
  }
})

if (window.Phone) wake()

document.fonts?.load('600 40px Fredoka')

document.fonts?.load('700 40px Fredoka')

window.lab = {
  track,
  report,
  diary,
  EVENTS,
  repair,
  loadSave,
  save,
  stash,
  rescueGame,
  loop,
  takeGift,
  giftReady,
  starts,
  STRETCHES,
  offer,
  swapCards,
  take,
  earned,
  leapTo,
  BUILD,
  pickOne,
  choose,
  pull,
  INDEX,
  auras,
  trails,
  voices,
  setOf,
  pair,
  sets,
  kit,
  tuneUp,
  VOICES,
  setOn,
  setFull,
  die,
  playReels,
  reel,
  piecesOf,
  listen,
  draw1,
  open,
  prizes,
  pool,
  unbox,
  deal,
  kinds,
  buildSide,
  hide,
  reveal,
  unbox,
  crate,
  boxes,
  rollBox,
  RARE,
  show,
  get roll() {
    return roll
  },
  worlds,
  isle,
  owns,
  paidFor,
  tryOn,
  pickOf,
  stage7,
  weekly,
  get trying() {
    return trying
  },
  get haul() {
    return haul
  },
  decor,
  keepsakes,
  climbed,
  scene,
  gauge,
  meter,
  shelf,
  view,
  get res() {
    return res
  },
  set res(q) {
    res = q
  },
  RIVALS,
  faced,
  crowds,
  SPIKES,
  get twist() {
    return twist
  },
  set twist(q) {
    twist = q
  },
  TWISTS,
  todays,
  middle,
  showMenu,
  spot,
  get field() {
    return field
  },
  land,
  get folk() {
    return folk
  },
  trophies,
  GIFTS,
  tile,
  G,
  mem,
  balls,
  prep,
  dress,
  settle,
  postcard,
  logo,
  hero,
  paper,
  pose,
  wings,
  hats,
  onto,
  tick,
  render,
  between,
  remember,
  press,
  reset,
  get H() {
    return H
  },
  get state() {
    return state
  },
  STEP,
}

stock().mix.forEach((o) => chore(() => capsule(o.q.rare, 0, o)))

tuneUp(pickOf('voice'))

requestAnimationFrame(loop)
