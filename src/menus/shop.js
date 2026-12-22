const draw1 = (b = booth, min = 0) => {
  const p = b === 'ball' ? mem.pity : mem.pity2
  p.e++
  p.l++
  const u = Math.random() * 100
  let r = u < 3 ? 3 : u < 13 ? 2 : u < 40 ? 1 : 0
  if (p.l >= LEGEND) r = 3
  else if (p.e >= EPIC && r < 2) r = 2
  r = Math.max(r, min)
  if (r > 1) p.e = 0
  if (r === 3) p.l = 0
  const all = pool(b).filter((o) => o.q.rare === r),
    left = all.filter((o) => !open(o.q)),
    l = left.length ? left : all,
    o = l[Math.floor(Math.random() * l.length)],
    rep = !left.length
  if (rep) mem.bank += RARE[r].back
  else {
    mem.own.push(o.q.need[0] === 'egg' ? o.q.id : shopKey(o.q))
    mem.seen = [...(mem.seen || []), keyOf(closet[o.k][1], o.q)]
  }
  return { ...o, rep, back: RARE[r].back }
}

const pull = (n) => {
  const cost = n > 1 ? TEN : PULL
  if (mem.bank < cost) return
  wake()
  mem.bank -= cost
  const got = Array.from({ length: n }, () => draw1())
  save()
  dress()
  haul = { ...haul, up: 0, did: [], from: mem.bank, to: mem.bank }
  news = []
  roll = {
    got,
    i: -1,
    t: 0,
    knock: 0,
    boom: false,
    done: false,
    top: Math.max(...got.map((o) => o.q.rare)),
  }
  show('shop')
}

const inside = () => {
  const u = Math.random() * 100
  if (u < 8) return draw1(Math.random() < 0.5 ? 'ball' : 'style')
  const r = u < 11 ? 3 : u < 21 ? 2 : u < 48 ? 1 : 0,
    n =
      Math.round(
        rnd(
          ...[
            [15, 30],
            [40, 70],
            [100, 140],
            [250, 350],
          ][r],
        ) / 5,
      ) * 5
  mem.bank += n
  return { k: 'stars', n, rep: 0, q: { name: n + ' stars', rare: r } }
}

const unbox = () => {
  if (!mem.chests) return
  wake()
  const got = Array.from({ length: Math.min(10, mem.chests) }, inside)
  mem.chests -= got.length
  save()
  dress()
  news = []
  roll = {
    got,
    chest: 1,
    i: -1,
    t: 0,
    knock: 0,
    boom: false,
    done: false,
    top: Math.max(...got.map((o) => o.q.rare)),
  }
  show('shop')
}

const onward = () => {
  if (roll.i < roll.got.length - 1) {
    roll.i++
    roll.t = 0
    roll.boom = false
  } else finish()
}

const finish = () => {
  if (roll.done) return
  roll.done = true
  if (roll.got.length > 1) {
    roll.i = roll.got.reduce((b, o, i) => (o.q.rare > roll.got[b].q.rare ? i : b), 0)
    roll.t = OPEN + 0.6
    roll.boom = true
  }
  show('shop')
}

const wearing = (k, q) => {
  const w = { wing: pickOf('wing'), trail: pickOf('trail'), aura: pickOf('aura'), hat: pickOf('hat') }
  if (k) w[k] = q
  return w
}

const curl = (tr, px, py, k, wide = 9) => {
  const P = []
  for (let i = 0; i <= 44; i++) {
    const t = i / 44,
      u = 1 - t
    P.push({
      x: px + k * (u * u * u * -46 + 3 * u * u * t * -34 + 3 * u * t * t * 4 + t * t * t * 2),
      y: py + k * (u * u * u * 24 + 3 * u * u * t * -34 + 3 * u * t * t * 34 + t * t * t * 0),
    })
  }
  sash(P, tr, wide * k, false, true, Math.floor(clock * 14))
}

const doll = (w, o = {}) => {
  x.save()
  w.aura?.draw(clock)
  x.restore()
  hero({ ...pose(0, 0), lx: Math.sin(clock * 0.9), ly: -0.2, ...o }, w)
}

const coffer = (t, lid) => {
  const j = lid ? 0 : Math.sin(t * 46) * 2.2 * Math.min(1, t * 2)
  x.save()
  x.translate(j, 0)
  el(0, 58, 70, 10, 'rgba(12,11,52,.35)')
  if (lid) {
    glow(x, 0, 4, 120 * lid, '#fff0a0', 0.9)
    box('#5a2a08', -50, -14, 100, 24, 6)
  }
  x.save()
  x.translate(0, -lid * 34)
  x.scale(1, 1 - lid * 0.35)
  x.fillStyle = '#ffb81f'
  x.beginPath()
  x.roundRect(-58, -46, 116, 46, [34, 34, 6, 6])
  x.fill()
  x.fillStyle = '#ffd766'
  x.beginPath()
  x.roundRect(-46, -38, 92, 12, 6)
  x.fill()
  x.restore()
  box('#ee8a1d', -58, 0, 116, 56, 12)
  box('#c9650c', -58, 0, 116, 9, 2)
  for (const u of [-40, 28]) box('#ffd21f', u, 0, 12, 56, 2)
  box('#ffffff', -14, -12, 28, 32, 9)
  disc(0, 3, 6, '#ee8a1d')
  x.restore()
}

const machine = (t, busy) => {
  const A = booth === 'ball' ? ['#ff5f7f', '#d83f63'] : ['#8b5cff', '#6a38dd']
  const j = busy ? Math.sin(t * 46) * 2.2 * Math.min(1, t * 3) : 0
  x.save()
  x.translate(j, 0)
  el(0, 58, 66, 10, 'rgba(28,32,96,.28)')
  box(A[1], -54, -16, 108, 74, 16)
  box(A[0], -54, -20, 108, 70, 16)
  box('#ffffff', -60, -28, 120, 16, 8)
  x.save()
  x.beginPath()
  x.arc(0, -74, 54, 0, TAU)
  x.fillStyle = '#ffffff48'
  x.fill()
  x.clip()
  for (let i = 0; i < 19; i++) {
    const r = Math.floor(i / 6),
      u = -42 + (i % 6) * 17 + (r % 2) * 8,
      v = -34 - r * 15 + (busy ? Math.sin(t * 30 + i * 2) * 6 : Math.sin(clock * 1.5 + i) * 0.8),
      c = RARE[[0, 1, 0, 2, 0, 1, 3, 0, 2, 1][i % 10]]
    if (booth === 'ball') {
      disc(u, v, 9.5, '#ffffff')
      x.fillStyle = c.c
      x.beginPath()
      x.arc(u, v, 9.5, 0, Math.PI)
      x.fill()
    } else {
      x.save()
      x.translate(u, v)
      x.rotate(i * 1.3)
      x.scale(0.36, 0.36)
      x.lineJoin = 'round'
      starPath(x, 25)
      x.fillStyle = x.strokeStyle = c.c
      x.lineWidth = 12
      x.stroke()
      x.fill()
      x.restore()
    }
  }
  x.restore()
  arcs(5, '#ffffffb0', [0, -74, 54])
  arcs(6, '#ffffffa0', [0, -74, 43, 3.5, 4.4])
  box('#ffffff', -16, -134, 32, 12, 6)
  box('#3a1530', -34, 6, 30, 34, 8)
  box('#ffffff30', -30, 10, 22, 6, 3)
  x.save()
  x.translate(26, 18)
  disc(0, 0, 17, '#ffffff')
  x.rotate(busy ? t * 9 : Math.sin(clock * 1.2) * 0.12)
  box('#ffb81f', -14, -4.5, 28, 9, 4.5)
  disc(0, 0, 5, '#ee9200')
  x.restore()
  x.restore()
}

const capsule = (r, q) => {
  disc(0, 3, q, 'rgba(28,32,96,.2)')
  disc(0, 0, q, '#ffffff')
  x.fillStyle = RARE[r].c
  x.beginPath()
  x.arc(0, 0, q, 0, Math.PI)
  x.fill()
  x.fillStyle = RARE[r].d
  x.fillRect(-q, -q * 0.07, q * 2, q * 0.14)
  arcs(q * 0.1, '#ffffffc0', [0, 0, q * 0.74, 3.6, 4.3])
}

const gacha = (cw, ch) => {
  const s = roll,
    z = Math.min((ch - 70 * Z) / 215, cw / 230, 3.4)
  x.save()
  x.translate(cw / 2, ch - (s && !s.done ? ch * 0.24 : 20) - z * 58)
  if (!s || s.i < 0) {
    const p = 1 + 0.06 * Math.exp(-6 * stand.poke) * Math.cos(22 * stand.poke)
    x.scale(z * p, z * (2 - p))
    if (s?.chest) coffer(s.t, clamp((s.t - 0.8) / 0.35, 0, 1))
    else machine(s ? s.t : 0, !!s)
    if (s && !s.chest && s.t > 0.85) {
      const f = clamp((s.t - 0.85) / 0.35, 0, 1)
      x.translate(-19 - f * 4, 24 + f * 26)
      x.scale(f, f)
      x.rotate(f * 5)
      capsule(s.top, 17)
    }
    x.restore()
    return
  }
  x.restore()
  const o = s.got[Math.min(s.i, s.got.length - 1)],
    r = RARE[o.q.rare]
  const veil = s.t < OPEN ? 0.55 : 0.9
  x.fillStyle = 'rgba(10,9,42,' + veil + ')'
  x.fillRect(0, 0, cw, ch + 400)
  const head = 70 * Z,
    room = ch - head - (s.done ? 18 : 64) * Z,
    big = Math.min(room, cw * 1.08, 470 * Z),
    wide = big * 0.8,
    mid = head + room / 2,
    f = big / 400
  x.save()
  x.translate(cw / 2, mid)
  if (s.t < OPEN) {
    const j = s.t / OPEN
    glow(x, 0, 0, f * (200 + j * 170), r.c, 0.4 + j * 0.6)
    x.rotate(Math.sin(s.t * 40) * 0.14 * j)
    x.scale(1 + j * 0.14, 1 + j * 0.14)
    if (s.chest) {
      x.scale(f * 2.2, f * 2.2)
      coffer(s.t, j > 0.75 ? (j - 0.75) * 2 : 0)
    } else capsule(o.q.rare, f * 72 * Math.min(1, s.t * 8))
  } else {
    const u = s.t - OPEN,
      z1 = 1 + 0.16 * Math.exp(-6 * u) * Math.cos(16 * u),
      n = 12
    x.save()
    x.rotate(clock * 0.25)
    x.fillStyle = r.c
    x.globalAlpha = [0.1, 0.16, 0.26, 0.36][o.q.rare]
    for (let i = 0; i < n; i++) {
      x.rotate(TAU / n)
      x.beginPath()
      x.moveTo(0, 0)
      x.lineTo(1600, -190)
      x.lineTo(1600, 190)
      x.fill()
    }
    x.restore()
    glow(x, 0, 0, big * 0.75, r.c, 0.55)
    const m = 10 + o.q.rare * 12,
      g = 1 - Math.exp(-3 * u)
    for (let i = 0; i < m && u < 2.8; i++) {
      const a = i * 2.4,
        l = f * (230 + ((i * 37) % 150)) * g
      x.save()
      x.translate(Math.cos(a) * l, Math.sin(a) * l + u * u * 70)
      x.rotate(a + u * 3)
      x.globalAlpha = clamp(2.8 - u, 0, 1)
      x.fillStyle = ['#ffffff', r.c, '#ffdf3d'][i % 3]
      x.fillRect(-7, -4, 14, 8)
      x.restore()
    }
    x.scale(z1 * f, z1 * f)
    const isNew = o.k !== 'stars' && !o.rep,
      kindOf = { wing: 'Ball', trail: 'Trail', aura: 'Aura', hat: 'Extra', stars: 'Stars' }[o.k]
    box(r.d, -160, -192, 320, 392, 38)
    box(r.c, -160, -200, 320, 392, 38)
    box('#20256b', -148, -146, 296, 206, 24)
    text(r.name, 0, -172, 27, '#ffffff')
    x.save()
    x.beginPath()
    x.roundRect(-148, -146, 296, 206, 24)
    x.clip()
    glow(x, 0, -43, 190, r.c, 0.5)
    x.translate(0, -43)
    if (o.k === 'stars') {
      x.translate(0, -6)
      pile(o.q.rare, 2.1)
    } else if (o.k === 'trail') {
      x.translate(66, 10)
      x.scale(2.5, 2.5)
      curl(o.q, -2, 0, 1.15, 11)
      hero({ ...pose(0, 0), lx: 0.8, ly: -0.3 }, { wing: wings[0], hat: hats[0] })
    } else {
      const z = o.k === 'aura' ? 1.9 : o.k === 'hat' ? 2.5 : 2.8
      x.translate(0, o.k === 'hat' ? 26 : 4)
      x.scale(z, z)
      doll(
        {
          wing: o.k === 'wing' ? o.q : wings[0],
          aura: o.k === 'aura' ? o.q : null,
          hat: o.k === 'hat' ? o.q : hats[0],
        },
        { lx: 0, ly: 0 },
      )
    }
    x.restore()
    let size = 37
    x.font = face(size, 700)
    const w = x.measureText(o.q.name).width
    if (w > 280) size *= 280 / w
    text(o.q.name, 0, 98, size, '#ffffff')
    if (o.k === 'stars') text('Added to your stars', 0, 146, 23, '#ffffff')
    else if (o.rep) text(kindOf + ' you own, +' + o.back + ' stars', 0, 146, 22, '#ffffff')
    else text(kindOf, 0, 146, 25, '#ffffff')
    if (isNew) {
      x.save()
      x.translate(128, -186)
      x.rotate(0.16)
      const k = 1 + 0.5 * Math.exp(-7 * u) * Math.cos(18 * u)
      x.scale(k, k)
      box('#0c0b3440', -50, -20, 100, 46, 23)
      box('#ffdf3d', -50, -24, 100, 46, 23)
      say(x, 'NEW', 0, 0, 27, INK)
      x.restore()
    }
  }
  x.restore()
  if (s.t >= OPEN && s.t - OPEN < 0.16) {
    x.fillStyle = 'rgba(255,255,255,' + (1 - (s.t - OPEN) / 0.16) * (calm ? 0.3 : 0.8) + ')'
    x.fillRect(0, 0, cw, ch + 400)
  }
  if (s.t > OPEN + 0.25 && !s.done)
    text(
      s.got.length > 1 ? s.i + 1 + ' of ' + s.got.length : 'Tap to go on',
      cw / 2,
      ch - 34 * Z,
      20 * Z,
      '#ffffffd0',
    )
}

const rolling = () => {
  const s = roll
  if (!s) return
  s.t += 1 / 60
  if (s.done) return
  if (s.i < 0) {
    if (s.t > s.knock && s.t < 1) {
      s.knock += 0.13
      tone(200 + s.knock * 260, 170, 0.07, 'triangle', 0.13)
      buzz(6)
    }
    if (s.t > 1.3) {
      s.i = 0
      s.t = 0
    }
    return
  }
  if (s.t >= OPEN && !s.boom) {
    s.boom = true
    const r = s.got[s.i].q.rare
    buzz([[25], [20, 25, 40], [20, 30, 20, 30, 70], [40, 30, 40, 30, 40, 30, 150]][r])
    ;[0, 4, 7, 12, 16, 19, 24]
      .slice(0, 3 + r + (r > 2 ? 1 : 0))
      .forEach((n, i) =>
        tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.4 + r * 0.12, 'triangle', 0.13, i * 0.055),
      )
    whoosh(400, 5000, 0.4 + r * 0.1, 0.25)
  }
  if (s.got.length === 1 && s.t > OPEN + 1.1) finish()
}

Object.assign(views, {
  shop(box) {
    const scene = make('div'),
      c = make('canvas')
    scene.id = 'scene'
    c.id = 'show'
    c.style.cursor = 'pointer'
    look = null
    scene.append(c)
    box.append(scene)
    if (!roll) {
      const t = tabs(
        [
          ['ball', 'Balls'],
          ['style', 'Trails and more'],
        ],
        booth,
        (k) => {
          booth = k
          stand.poke = 0
          show('shop')
        },
      )
      t.className = 'tabs top'
      scene.append(t)
    }
    c.addEventListener('pointerdown', () => {
      if (!roll || roll.done) {
        stand.poke = 0
        tone(300, 520, 0.12, 'sine', 0.12)
        return
      }
      if (roll.i < 0) {
        roll.i = 0
        roll.t = 0
      } else if (roll.t < OPEN) roll.t = OPEN
      else if (roll.t > OPEN + 0.25) onward()
    })
    if (roll && !roll.done) {
      const b = act('Skip', () => {
        roll.i = roll.got.length - 1
        roll.t = OPEN + 0.01
        roll.boom = true
        roll.skip = true
        finish()
      })
      b.id = 'skip'
      scene.append(b)
      return
    }
    const tray = make('div', null, 'tray'),
      pay = (n, cost, label) => {
        const b = act(null, () => pull(n), mem.bank >= cost ? 'hot' : '')
        b.append(make('span', label))
        const s = make('small')
        s.innerHTML = COIN + (mem.bank >= cost ? cost : mem.bank + ' of ' + cost)
        b.append(s)
        b.disabled = mem.bank < cost
        return b
      },
      two = make('div', null, 'pulls')
    if (roll) {
      const pickd = () => roll.got[roll.i < 0 ? 0 : roll.i],
        ok = act('', () => {
          const o = pickd()
          if (o.k !== 'stars' && !o.rep) {
            mem.look[o.k] = o.q.id
            save()
            tab = o.k
            roll = null
            show('moth')
            return
          }
          roll = null
          if (state === 'dead') {
            hide()
            dress()
            return
          }
          show('shop')
        }),
        word = () => {
          const o = pickd()
          ok.textContent = o.k !== 'stars' && !o.rep ? 'Wear it' : 'Done'
        }
      if (roll.got.length > 1) {
        const g = make('div', null, 'won')
        roll.got.forEach((o, i) => {
          const d = make('button')
          d.style.setProperty('--r', RARE[o.q.rare].c)
          d.setAttribute('aria-pressed', i === roll.i)
          d.setAttribute('aria-label', o.q.name + ', ' + RARE[o.q.rare].name)
          d.append(thumb(o.k, o.q))
          d.append(
            make(
              'small',
              o.k === 'stars' ? o.n : o.rep ? '+' + o.back : 'New',
              o.k === 'stars' || o.rep ? '' : 'fresh',
            ),
          )
          d.addEventListener('click', () => {
            roll.i = i
            roll.t = OPEN + 0.6
            for (const e of g.children) e.setAttribute('aria-pressed', e === d)
            word()
            tone(520 + i * 20, 620 + i * 20, 0.08, 'triangle', 0.08)
          })
          g.append(d)
        })
        tray.append(g)
      }
      word()
      const pulled = roll.chest,
        one = pickd()
      if (pulled || (one.k !== 'stars' && !one.rep) || roll.got.length > 1) {
        const c = act('Close', () => {
          const dead = state === 'dead'
          roll = null
          if (pulled || dead) {
            hide()
            dress()
          } else show('shop')
        })
        if (ok.textContent === 'Done') ok.hidden = true
        two.append(c, ok)
        if (ok.hidden && pulled) two.style.gridTemplateColumns = '1fr'
      } else two.append(ok)
      if (!pulled) {
        const a = pay(roll.got.length, roll.got.length > 1 ? TEN : PULL, 'Pull again')
        a.style.gridColumn = '1/-1'
        two.append(a)
      }
    } else {
      const left = pool(booth),
        o = make('div', null, 'odds')
      RARE.forEach((r, i) => {
        const d = make('div')
        d.style.setProperty('--r', r.c)
        d.append(make('b', r.odds + '%'), make('span', r.name))
        o.append(d)
      })
      tray.append(
        o,
        make(
          'p',
          'Epic within ' +
            (EPIC - (booth === 'ball' ? mem.pity : mem.pity2).e) +
            ', Legendary within ' +
            (LEGEND - (booth === 'ball' ? mem.pity : mem.pity2).l) +
            '. You have ' +
            left.filter((o) => open(o.q)).length +
            ' of ' +
            left.length +
            '.',
          'luck',
        ),
      )
      two.append(pay(1, PULL, 'Pull 1'), pay(10, TEN, 'Pull 10'))
    }
    tray.append(two)
    box.append(tray)
  },
})
