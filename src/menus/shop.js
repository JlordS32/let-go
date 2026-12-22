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

const reveal = (got, chest) => {
  news = []
  roll = {
    got,
    chest,
    i: -1,
    t: 0,
    knock: 0,
    boom: false,
    done: false,
    top: Math.max(...got.map((o) => o.q.rare)),
  }
  show('shop')
}

const pull = (n, free) => {
  const cost = free ? 0 : n > 1 ? TEN : PULL
  if (mem.bank < cost) {
    track('shop.short', { bank: mem.bank, cost })
    return
  }
  track('shop.pull', { n, cost })
  wake()
  mem.bank -= cost
  const got = Array.from({ length: n }, () => draw1())
  save()
  dress()
  haul = { ...haul, up: 0, did: [], from: mem.bank, to: mem.bank }
  reveal(got)
}

const inside = () => {
  const u = Math.random() * 100
  if (u < 24) return draw1(Math.random() < 0.5 ? 'ball' : 'style')
  if (u < 25) return draw1(Math.random() < 0.5 ? 'ball' : 'style', 3)
  const r = u < 33 ? 2 : u < 60 ? 1 : 0,
    n = [80, 140, 260][r] + Math.floor(Math.random() * 5) * 10
  mem.bank += n
  return { k: 'stars', n, rep: 0, q: { name: n + ' stars', rare: r } }
}

const unbox = () => {
  if (!mem.chests) return
  wake()
  const got = Array.from({ length: Math.min(10, mem.chests) }, inside)
  mem.chests -= got.length
  track('chest.open', { n: got.length })
  save()
  dress()
  reveal(got, 1)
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
    roll.t = cue() + 0.6
    roll.boom = true
  }
  show('shop')
}

const wearing = (k, q) => {
  const w = {
    wing: pickOf('wing'),
    trail: pickOf('trail'),
    aura: pickOf('aura'),
    hat: pickOf('hat'),
    rim: pickOf('rim'),
    voice: pickOf('voice'),
  }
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
          ['style', 'Style'],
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
      if (roll.i < 0) roll.t = Math.max(roll.t, LEAD - 0.22)
      else if (roll.t < cue()) roll.t = cue()
      else if (roll.t > cue() + 0.25) onward()
    })
    if (roll && !roll.done) {
      const b = act('Skip', () => {
        roll.i = roll.got.length - 1
        roll.t = cue() + 0.01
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
            roll = null
            hide()
            reset()
            start()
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
          ok.textContent = o.k !== 'stars' && !o.rep ? 'Play with it' : 'Done'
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
            roll.t = cue() + 0.6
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
            '.',
          'luck',
        ),
        make('p', left.filter((o) => open(o.q)).length + ' of ' + left.length + ' from this machine', 'luck'),
      )
      const ten = pay(10, TEN, 'Pull 10')
      ten.classList.add('best')
      ten.append(make('em', 'Epic or better'))
      two.append(pay(1, PULL, 'Pull 1'), ten)
      if (freePull()) {
        const f = act(null, takeFree, 'free')
        f.innerHTML = AD + 'Free pull today'
        two.append(f)
      }
    }
    tray.append(two)
    box.append(tray)
  },
})
