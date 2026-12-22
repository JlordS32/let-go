const $ = (id) => document.getElementById(id)

const unseen = () =>
  Object.values(closet).some(([, l]) =>
    l.some((q) => q.need.length && open(q) && !(mem.seen || []).includes(keyOf(l, q))),
  )

const keyOf = (l, q) =>
  (l === wings ? 'w' : l === trails ? 't' : l === auras ? 'u' : l === rims ? 'r' : l === voices ? 's' : 'h') +
  q.id

const make = (tag, text, cls) => {
  const e = document.createElement(tag)
  if (text != null) e.textContent = text
  if (cls) e.className = cls
  return e
}

const act = (text, f, cls) => {
  const b = make('button', text, cls)
  b.addEventListener('click', f)
  return b
}

const tabs = (list, now, f) => {
  const d = make('div', null, 'tabs')
  for (const [k, n] of list) {
    const b = act(n, () => f(k))
    b.setAttribute('aria-pressed', k === now)
    d.append(b)
  }
  return d
}

const TICK =
  '<svg viewBox="0 0 24 24"><path d="M4 12.500l5.500 5.500L20 7" fill="none" stroke="#1c2060" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const COIN =
    '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.8 6.2.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.100 1.200-6.200L3 9.600l6.200-.8z" fill="#ffb400" stroke="#ffb400" stroke-width="3" stroke-linejoin="round"/></svg>',
  stand = { hop: 9, poke: 9, cheer: 9, x: 0, y: 0, seen: -9 },
  LEFT = 'M15 5l-7 7 7 7',
  RIGHT = 'M9 5l7 7-7 7'

const arrow = (d, l, f, cls) => {
  const b = act(null, f, cls)
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>'
  b.setAttribute('aria-label', l)
  return b
}

const pager = (list, size, cell, pick, after) => {
  const grid = make('div', null, 'grid'),
    flip = make('div', null, 'flip'),
    n = Math.ceil(list.length / size)
  let page = -1,
    from = null,
    slid = false
  const deal = () => {
    grid.textContent = ''
    flip.textContent = ''
    for (let i = 0; i < size; i++) {
      const q = list[page * size + i]
      if (!q) {
        grid.append(make('div', null, 'gap'))
        continue
      }
      const b = cell(q)
      b.item = q
      b.addEventListener('click', () => {
        if (!slid) pick(q)
      })
      grid.append(b)
    }
    const a = arrow(LEFT, 'Previous page', () => turn(-1)),
      z = arrow(RIGHT, 'Next page', () => turn(1))
    a.disabled = !page
    z.disabled = page >= n - 1
    flip.append(a)
    for (let i = 0; i < n; i++) flip.append(make('i', null, i === page ? 'on' : ''))
    flip.append(z)
    flip.style.visibility = n > 1 ? '' : 'hidden'
  }
  const turn = (d) => {
    const p = clamp(page + d, 0, n - 1)
    if (p === page) return
    page = p
    deal()
    after()
    grid.animate?.(
      [
        { transform: 'translateX(' + d * 40 + 'px)', opacity: 0.2 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: calm ? 0 : 180, easing: 'ease-out' },
    )
    tone(520, 560, 0.05, 'triangle', 0.06)
  }
  grid.addEventListener('pointerdown', (e) => {
    from = e.clientX
    slid = false
  })
  for (const k of ['pointerup', 'pointercancel'])
    grid.addEventListener(k, (e) => {
      if (from === null) return
      const m = e.clientX - from
      from = null
      if (Math.abs(m) > 36) {
        slid = true
        setTimeout(() => (slid = false), 60)
        turn(m < 0 ? 1 : -1)
      }
    })
  grid.addEventListener(
    'wheel',
    (e) => {
      const t = performance.now()
      if (t - wheel > 250 && Math.abs(e.deltaY + e.deltaX) > 8) {
        wheel = t
        turn(e.deltaY + e.deltaX > 0 ? 1 : -1)
      }
    },
    { passive: true },
  )
  return {
    grid,
    flip,
    find(q) {
      const p = Math.max(0, Math.floor(list.indexOf(q) / size))
      if (p !== page) {
        page = p
        deal()
      }
    },
  }
}

const ribbon = (q, px, py, k) => {
  for (const [c, w] of [
    [q.a + 'aa', 17],
    [q.b, 8],
  ]) {
    x.strokeStyle = c
    x.lineCap = 'round'
    x.lineWidth = w * k
    x.beginPath()
    x.moveTo(px - 40 * k, py + 22 * k)
    x.bezierCurveTo(px - 12 * k, py - 46 * k, px + 10 * k, py + 44 * k, px + 38 * k, py - 20 * k)
    x.stroke()
  }
}

const pile = (rare, z) => {
  for (const [u, v, q] of [
    [0, 0, 1],
    [-20, 12, 0.72],
    [21, 13, 0.72],
    [-8, 24, 0.6],
    [13, 27, 0.6],
    [0, -24, 0.6],
    [-26, -10, 0.5],
    [27, -9, 0.5],
  ]
    .slice(0, 3 + rare * 2)
    .reverse()) {
    x.save()
    x.translate(u * z, v * z)
    paper(x, 25 * q * z, 'plain', true, looks.plain, false)
    x.restore()
  }
}

const hem = () => {
  const c = make('canvas', null, 'hem')
  c.width = c.height = 180
  onto(c.getContext('2d'), () => {
    x.save()
    x.beginPath()
    x.roundRect(0, 0, 180, 180, 40)
    x.roundRect(9, 9, 162, 162, 32)
    x.clip('evenodd')
    const n = RAINBOW.length * 2
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n,
        b = a + TAU / n + 0.01
      poly(
        RAINBOW[i % 7],
        90,
        90,
        90 + Math.cos(a) * 200,
        90 + Math.sin(a) * 200,
        90 + Math.cos(b) * 200,
        90 + Math.sin(b) * 200,
      )
    }
    x.restore()
  })
  return c
}

const thumb = (k, q) => {
  const c = document.createElement('canvas')
  c.width = c.height = 180
  onto(c.getContext('2d'), () => {
    x.scale(1.5, 1.5)
    if (k === 'stars') {
      x.translate(60, 52)
      pile(q.rare, 1.1)
    } else if (k === 'trail') {
      x.translate(88, 38)
      curl(q, -2, 8, 1.6, 9)
      x.translate(1, 8)
      x.scale(0.72, 0.72)
      hero({ ...pose(0, 0), lx: 0.8, ly: -0.3 }, { wing: wings[0], hat: hats[0] })
    } else if (k === 'voice') {
      x.translate(60, 60)
      x.scale(1.15, 1.15)
      speaker(q)
    } else {
      x.translate(60, k === 'hat' ? 74 : 62)
      const z = q.rare === 4 ? 1.02 : k === 'aura' ? 1.12 : 1.5
      x.scale(z, z)
      doll(
        {
          wing: k === 'wing' ? q : wings[0],
          aura: k === 'aura' ? q : null,
          hat: k === 'hat' ? q : hats[0],
          rim: k === 'rim' ? q : null,
        },
        { lx: 0, ly: 0 },
      )
    }
  })
  return c
}
