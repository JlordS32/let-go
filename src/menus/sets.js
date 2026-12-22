let rack = 'week'

const AD = '<i class="ad">Ad</i>'

const showing = () => (rack === 'week' ? weekly() : starter)

const lap = 7.4

const path7 = (t) => {
  const A = [190, 330],
    B = [410, 250],
    R = 104,
    round = (c, a) => [c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R],
    glide = (a, va, b, vb, f) => {
      const g = f * f,
        h = g * f
      return [0, 1].map(
        (i) =>
          (2 * h - 3 * g + 1) * a[i] + (h - 2 * g + f) * va[i] + (3 * g - 2 * h) * b[i] + (h - g) * vb[i],
      )
    }
  t = ((t % lap) + lap) % lap
  const w = -5.2,
    a1 = 2.4 + w * 1.9,
    b0 = 2.6,
    b1 = b0 + 5.2 * 2,
    tan = (a, s) => [-Math.sin(a) * s, Math.cos(a) * s]
  if (t < 1.9) return { p: round(A, 2.4 + w * t), hook: A }
  if (t < 2.5) return { p: glide(round(A, a1), tan(a1, -330), round(B, b0), tan(b0, 330), (t - 1.9) / 0.6) }
  if (t < 4.5) return { p: round(B, b0 + 5.2 * (t - 2.5)), hook: B }
  const f = (t - 4.5) / 2.5
  if (f < 1) return { p: glide(round(B, b1), tan(b1, 1300), [250, -260], [-300, -1300], f), hot: 1 }
  return { p: [250, -300], off: 1 }
}

const stage7 = { t: 0, sparks: [], was: null }

const runway = (cw, vh, ch, d) => {
  const q = showing(),
    k = Math.min(cw / 600, vh / 560),
    s = stage7
  if (s.q !== q) Object.assign(s, { q, t: 0, sparks: [] })
  x.fillStyle = q.sky[1]
  x.fillRect(0, 0, cw, ch)
  x.save()
  x.translate(cw / 2, vh * 0.45)
  beams(12, 0.1, vh, '#ffffff', 0.07, idle * 0.1)
  x.restore()
  glow(x, cw / 2, vh * 0.55, vh * 0.6, q.glow, 0.9)
  for (let i = 0; i < 18; i++) {
    const f = (idle * (0.04 + (i % 5) * 0.012) + i * 0.137) % 1
    x.save()
    x.globalAlpha = Math.sin(f * Math.PI) * 0.5
    x.translate((((i * 97) % 101) / 101) * cw, vh * (1 - f))
    x.scale(0.7 * Z, 0.7 * Z)
    q.bit(i)
    x.restore()
  }
  const a = path7(s.t)
  s.t += d
  const b = path7(s.t)
  if (!!b.hook !== !!a.hook || (b.hot && !a.hot)) {
    for (let i = 0; i < (b.hot ? 26 : 12); i++) {
      const c = rnd(0, TAU),
        v = rnd(120, b.hot ? 520 : 330)
      s.sparks.push({ x: b.p[0], y: b.p[1], vx: Math.cos(c) * v, vy: Math.sin(c) * v, i, t: 0 })
    }
    if (b.hot) s.flash = 1
  }
  s.flash = Math.max(0, (s.flash || 0) - d * 3)
  x.save()
  x.translate(cw / 2, vh * 0.44)
  x.scale(k, k)
  x.translate(-300, -270)
  x.lineCap = x.lineJoin = 'round'
  for (const [c, e] of [
    [[190, 330], !!b.hook && b.hook[0] < 300],
    [[410, 250], !!b.hook && b.hook[0] > 300],
  ]) {
    x.save()
    x.translate(...c)
    glow(x, 0, 0, e ? 90 : 55, '#fff0a0', e ? 0.9 : 0.5)
    paper(x, e ? 25 : 21, 'plain', true, looks.plain, false)
    x.restore()
  }
  if (b.hook) q.rope(...b.hook, ...b.p, 7)
  if (!b.off) {
    const P = []
    for (let i = 34; i >= 0; i--) {
      const u = path7(Math.max(0, s.t % lap) - i / 60)
      if ((s.t % lap) - i / 60 > 0) P.push({ x: u.p[0], y: u.p[1] })
    }
    sash(P, q.trail, 15, false, true, Math.floor(s.t * 60))
    const n = path7(s.t + 0.01),
      vx = (n.p[0] - b.p[0]) * 100,
      vy = (n.p[1] - b.p[1]) * 100
    if (b.hot) blaze(b.p[0], b.p[1], Math.atan2(vy, vx), q, true, 0.8)
    x.save()
    x.translate(...b.p)
    const z = b.hot ? 1.5 : 1.35
    x.scale(z, z)
    q.aura?.draw(clock)
    hero(
      { ...pose(0, 0), lx: vx, ly: vy, rim: 1, t: clamp(vx / 2200, -0.4, 0.4) },
      { wing: q.ball, hat: q.hat || hats[0], rim: q.rim, aura: q.aura },
    )
    x.restore()
  }
  for (const e of s.sparks) {
    e.t += d * 1.5
    x.save()
    x.globalAlpha = Math.max(0, 1 - e.t)
    x.translate(e.x + e.vx * e.t * 0.7, e.y + e.vy * e.t * 0.7)
    x.rotate(e.i + e.t * 3)
    q.bit(e.i)
    x.restore()
  }
  s.sparks = s.sparks.filter((e) => e.t < 1)
  x.restore()
  if (s.flash && !calm) {
    x.fillStyle = 'rgba(255,255,255,' + s.flash * 0.5 + ')'
    x.fillRect(0, 0, cw, vh)
  }
  if (stand.cheer < 1.4)
    for (let i = 0; i < 40; i++) {
      const c = i * 2.4,
        l = (60 + ((i * 37) % 160)) * Z * (1 - Math.exp(-3 * stand.cheer))
      x.save()
      x.globalAlpha = clamp(1.4 - stand.cheer, 0, 1)
      x.translate(cw / 2 + Math.cos(c) * l, vh * 0.45 + Math.sin(c) * l + stand.cheer ** 2 * 60)
      x.rotate(c + stand.cheer * 3)
      x.scale(Z, Z)
      q.bit(i)
      x.restore()
    }
}

const blaze = (px, py, a, set, big, k = 1) => {
  const layers = big
    ? [
        ['#5f7bff', 330, 58],
        ['#5fe3ff', 230, 45],
        ['#ffffff', 130, 31],
      ]
    : [
        ['#ff5a3c', 150, 40],
        ['#ffdf3d', 105, 31],
        ['#fff6d0', 62, 22],
      ]
  x.save()
  x.translate(px, py)
  x.rotate(a)
  x.scale(k, k)
  layers.forEach(([c0, l0, w0], i) => {
    const m = set?.flame[i],
      c = m ? m[0] : c0,
      l = l0 * (m ? m[1] : 1),
      w = w0 * (m ? m[2] : 1)
    x.fillStyle = c
    x.beginPath()
    x.moveTo(8, -w)
    x.quadraticCurveTo(-l * 0.5, -w * 0.8, -l * (1 + 0.12 * Math.sin(clock * 40 + w0)), 0)
    x.quadraticCurveTo(-l * 0.5, w * 0.8, 8, w)
    x.arc(8, 0, w, TAU / 4, -TAU / 4, true)
    x.fill()
  })
  x.lineCap = x.lineJoin = 'round'
  set?.comet(big)
  x.restore()
}

const flourish = (px, py, n) => {
  const q = setOn()
  if (!q) return
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = rnd(140, 480)
    parts.push({
      x: px,
      y: py,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      r: rnd(0.7, 1.5),
      life: 1,
      d: rnd(1.5, 2.6),
      i,
      set: q,
    })
  }
}

const buy = (q) => {
  if (!TEST_STORE || !paidFor(q.id)) return
  stand.cheer = 0
  climb5(5, 10, 0.22)
  chord(step5(5), 0.2)
  thud(1, 0.6)
  buzz([40, 30, 40, 30, 120])
  show('sets')
}

Object.assign(views, {
  sets(box) {
    const q = showing(),
      has = owns(q.id),
      scene = make('div'),
      c = make('canvas'),
      tag = make('div'),
      tray = make('div', null, 'tray'),
      two = make('div', null, 'pulls'),
      name = make('b', q.name + ' set')
    scene.id = 'scene'
    c.id = 'show'
    tag.id = 'tag'
    stage7.t = 0
    tag.append(
      name,
      make('span', has ? 'Yours to keep' : q.starter ? 'Only in the starter pack' : timeLeft('week')),
    )
    scene.append(c, tag)
    c.addEventListener('pointerdown', () => {
      const p = path7(stage7.t).p
      for (let i = 0; i < 14; i++) {
        const a = rnd(0, TAU),
          v = rnd(120, 420)
        stage7.sparks.push({ x: p[0], y: p[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, i, t: 0 })
      }
      chime(step5(5), 0.4)
      q.accent(step5(5))
      buzz(12)
    })
    tray.append(
      tabs(
        [
          ['week', 'This week'],
          ['starter', 'Starter pack'],
        ],
        rack,
        (k) => {
          rack = k
          stand.cheer = 9
          show('sets')
        },
      ),
    )
    const list = make('div', null, 'perks')
    for (const t of q.starter
      ? ['Royal set', STARTER_STARS.toLocaleString('en') + ' stars', 'No ads between runs, ever'].slice(
          0,
          window.Phone ? 3 : 2,
        )
      : [...piecesOf(q).map((o) => KIND[o.k]), 'Rope', 'Sparks', 'Comet'])
      list.append(make('span', t))
    tray.append(list)
    if (has) {
      const on = setFull() === q
      const b = act(on ? 'Wearing this' : 'Wear it', () => {
        dressIn(q)
        stand.cheer = 0
        climb5(5, 5, 0.18)
        show('sets')
      })
      b.className = on ? '' : 'hot'
      b.disabled = on
      two.append(b)
      two.style.gridTemplateColumns = '1fr'
    } else {
      const first = !mem.tried.includes(q.id)
      if (canTry(q)) {
        const b = act(null, () => (first ? tryOn(q) : watch('gift', (won) => won && tryOn(q))))
        b.innerHTML = 'Try it' + '<small>' + (first ? 'Free for one run' : AD + 'One run') + '</small>'
        two.append(b)
      } else two.style.gridTemplateColumns = '1fr'
      const p = act(null, () => buy(q), 'hot')
      p.innerHTML = 'Get it<small>' + q.price + '</small>'
      p.disabled = !TEST_STORE
      two.append(p)
    }
    tray.append(two)
    if (TEST_STORE && !has) tray.append(make('p', 'Test version. Nothing is charged.', 'luck'))
    box.append(scene, tray)
  },
})
