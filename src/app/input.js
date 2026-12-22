$('play').addEventListener('click', () => {
  if (state === 'ready') {
    start()
    cv.focus({ preventScroll: true })
  }
})

const shiftStart = (n) => {
  mem.from = clamp(starts() + n, 0, mem.far)
  save()
  tone(420 + mem.from * 20, 520 + mem.from * 20, 0.08, 'triangle', 0.1)
  dress()
}

$('b-less').addEventListener('click', () => shiftStart(-1))

$('b-more').addEventListener('click', () => shiftStart(1))

$('b-moth').addEventListener('click', () => {
  wake()
  show('moth')
})

$('b-runs').addEventListener('click', () => {
  board = 'all'
  show('runs')
})

$('b-look').addEventListener('click', () => {
  wake()
  show('look')
})

$('b-set').addEventListener('click', () => {
  wake()
  show('set')
})

$('b-shop').addEventListener('click', () => {
  wake()
  show('shop')
})

$('b-isle').addEventListener('click', () => {
  wake()
  show('isle')
})

$('b-index').addEventListener('click', () => {
  wake()
  show('index')
})

$('purse').addEventListener('click', () => show('shop'))

for (const k of ['b-day', 'b-week'])
  $(k).addEventListener('click', () => {
    wake()
    show('goal')
  })

$('b-deal').addEventListener('click', () => {
  wake()
  rack = 'week'
  stand.cheer = 9
  show('sets')
})

$('b-twist').addEventListener('click', () => {
  if (state !== 'ready') return
  twist = todays()
  press(G.p, true)
  G.held = !!G.hook
  cv.focus({ preventScroll: true })
})

$('again').addEventListener('click', () => {
  if (clock - deadAt < 0.9) return
  press(G.p, true)
  G.held = !!G.hook
  cv.focus({ preventScroll: true })
})

$('more').addEventListener('click', again)

$('twice').addEventListener('click', doubled)

$('b-chest').addEventListener('click', () => unbox())

$('gift').addEventListener('click', () => {
  if (trying) {
    rack = trying.q.starter ? 'starter' : 'week'
    stand.cheer = 9
    show('sets')
    return
  }
  if (mem.chests) unbox()
  else {
    if (!pool(booth).some((o) => !open(o.q))) booth = booth === 'ball' ? 'style' : 'ball'
    show('shop')
  }
})

$('out').addEventListener('click', home)

$('hold').addEventListener('click', pause)

$('shut').addEventListener('click', goBack)

$('veil').addEventListener('click', (e) => {
  if (e.target === $('veil') && panel !== 'pause' && panel !== 'pick') goBack()
})

window.goBack = goBack

const at = (e) => {
  const r = cv.getBoundingClientRect(),
    s = view()
  return { x: (e.clientX - r.left - s.ox) / s.k, y: (e.clientY - r.top - s.oy) / s.k }
}

const fit = () => {
  ledge = 0
  H = clamp((W * stage.clientHeight) / (stage.clientWidth || 1), 800, 1400)
  document.documentElement.style.setProperty('--w', view().k * W + 'px')
  findNotch()
  Z = clamp(Math.min((view().k * W) / 430, stage.clientHeight / 900), 1, 1.8)
  document.documentElement.style.setProperty('--z', Z)
  document.body.classList.toggle('roomy', (stage.clientWidth - view().k * W) / 2 > 276 * Z)
}

const findNotch = () => {
  notch = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--notch')) || 0) / view().k
}

const view = () => {
  const w = stage.clientWidth,
    h = stage.clientHeight,
    k = Math.min(w / W, h / H)
  return { k, ox: (w - W * k) / 2, oy: (h - H * k) / 2, w, h }
}

let pid = null

cv.addEventListener('pointerdown', (e) => {
  if (e.button || pid !== null) return
  e.preventDefault()
  cv.focus({ preventScroll: true })
  pid = e.pointerId
  try {
    cv.setPointerCapture(pid)
  } catch {}
  press(at(e), e.pointerType !== 'mouse')
})

cv.addEventListener('pointermove', (e) => {
  const t = e.pointerType !== 'mouse'
  if (!t || e.pointerId === pid) G.move(at(e), t)
})

const lift = (e) => {
  if (e.pointerId === pid) {
    pid = null
    if (paused) return
    if (count > 0) {
      G.held = !!G.hook
      return
    }
    G.up()
  }
}

cv.addEventListener('pointerup', lift)

cv.addEventListener('pointercancel', lift)

cv.addEventListener('contextmenu', (e) => e.preventDefault())

addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.code === 'KeyM') {
    mem.mute = !mem.mute
    save()
    if (panel === 'set') show('set')
    return
  }
  if (e.code === 'Escape' || (e.code === 'KeyP' && !panel)) {
    if (panel === 'pause') {
      hide()
      resume()
    } else if (state === 'play' || panel) goBack()
    return
  }
  if (panel === 'pick') {
    const i = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code)
    if (G.hand[i] && performance.now() - G.shown > 450) choose(G.hand[i])
    return
  }
  if (panel) return
  if (e.target.tagName === 'BUTTON' && /Space|Enter/.test(e.code)) return
  if (e.code !== 'Space') return
  e.preventDefault()
  if (!e.repeat) press(G.p, false)
})

addEventListener('keyup', (e) => {
  if (e.code === 'Space' && !paused && count <= 0) G.up()
})

addEventListener('blur', () => {
  pid = null
  pause()
})

document.getElementById('pic').addEventListener('click', async (e) => {
  const b = e.currentTarget,
    name = 'let-go-' + G.score + '.png'
  b.blur()
  try {
    const c = postcard()
    if (window.Phone) window.Phone.share(c.toDataURL('image/png').split(',')[1], name)
    else {
      await files.save({ filename: name, data: await new Promise((k) => c.toBlob(k, 'image/png')) })
      b.textContent = 'Saved'
    }
  } catch {
    b.textContent = 'Not saved'
  }
  setTimeout(() => (b.textContent = window.Phone ? 'Share picture' : 'Save picture'), 1600)
})

window.claude
  ?.use?.('downloads')
  .then((k) => {
    if (k) {
      files = k
      canShare = true
      document.getElementById('pic').textContent = 'Save picture'
      dress()
    }
  })
  .catch(() => {})
