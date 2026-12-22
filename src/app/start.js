prep()

fit()

reset()

addEventListener('resize', () => {
  fit()
  if (state === 'ready') reset()
})

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pause()
    ac?.suspend()
  } else ac?.resume()
})

document.fonts?.load('600 40px Fredoka')

document.fonts?.load('700 40px Fredoka')

window.lab = {
  BUILD,
  pickOne,
  choose,
  pull,
  INDEX,
  auras,
  trails,
  RARE,
  draw1,
  open,
  prizes,
  pool,
  unbox,
  deal,
  kinds,
  buildSide,
  show,
  get roll() {
    return roll
  },
  worlds,
  isle,
  decor,
  keepsakes,
  isleHome,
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

requestAnimationFrame(loop)
