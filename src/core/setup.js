let H = 800

const W = 600,
  TAU = Math.PI * 2,
  STEP = 1 / 120

const cv = document.getElementById('c'),
  stage = document.getElementById('stage')

let x = cv.getContext('2d', { alpha: false })

const still = matchMedia('(prefers-reduced-motion:reduce)').matches

const rnd = (a, b) => a + Math.random() * (b - a),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
