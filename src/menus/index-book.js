const sprite1 = (k) => ({ x, n: 0, r: 24, spin: 0, s: k })

const OBS = [
  [
    'crack',
    'Cracked stars',
    'They break if you hold on, then grow back',
    () => paper(x, 27, 'crumble', false, base.crumble, false),
  ],
  ['gum', 'Gumdrops', 'They bounce you away', () => skins.gum({ n: 1 })],
  [
    'slide',
    'Sliding stars',
    'They drift sideways, and stop when you grab them',
    () => {
      paper(x, 22, 'plain', false, '#ffffff', false)
      both(() => ln(5, '#ffffff', 36, -7, 44, 2, 36, 11))
    },
  ],
  [
    'wind',
    'Wind',
    'It pushes you sideways while you fly',
    () => {
      for (const [u, v, l] of [
        [-34, -16, 56],
        [-20, 0, 56],
        [-38, 16, 48],
      ])
        ln(6, '#ffffff', u, v, u + l, v)
    },
  ],
  ['jelly', 'Jellyfish', 'They float across slowly', () => skins.jelly({ n: 0 })],
  ['bee', 'Bees', 'Quick and wobbly', () => skins.bee({ n: 0 })],
  ['icicle', 'Icicles', 'Move away from the arrow', () => skins.icicle({ r: 22 })],
  [
    'dark',
    'Darkness',
    'You only see what is near you',
    () => {
      disc(0, 0, 38, '#120d3a')
      glow(x, 0, 0, 44, '#fff3b0', 0.9)
      disc(0, 0, 9, '#ffffff')
    },
  ],
  ['shroom', 'Mushrooms', 'They throw you up, so aim for them', () => skins.shroom({ n: 1 })],
  ['meteor', 'Meteors', 'Move away from the arrow', () => skins.meteor({ r: 24, spin: 0.4 })],
  [
    'wave',
    'Big waves',
    'The lava leaps up, then falls back',
    () => {
      x.save()
      x.beginPath()
      x.arc(0, 0, 38, 0, TAU)
      x.clip()
      sea(x, -6, -60, 120, 60, 0, clock, 0.6, worlds[10])
      x.restore()
    },
  ],
  ['ghost', 'Ghosts', 'They drift through everything', () => skins.ghost({ n: 0 })],
  [
    'fade',
    'Fading stars',
    'Still there, even when you can hardly see them',
    () => {
      x.globalAlpha *= 0.5 + 0.4 * Math.sin(clock * 2)
      paper(x, 27, 'plain', false, '#ffffff', false)
    },
  ],
  ['drone', 'Drones', 'Fast patrols, side to side', () => skins.drone({ n: 0 })],
  [
    'lift',
    'Lift stars',
    'They ride up and down',
    () => {
      paper(x, 22, 'plain', false, '#ffffff', false)
      for (const e of [-1, 1]) ln(5, '#ffffff', -8, e * 34, 0, e * 42, 8, e * 34)
    },
  ],
  [
    'storm',
    'Lightning',
    'Get off the glowing line',
    () => {
      soft('#ffe14d', 6, 6, -36, -18, 6, -2, 6, -8, 36, 18, -8, 2, -8, 14, -36)
    },
  ],
  ['ball', 'Bouncy balls', 'They bounce you away', () => skins.ball({ n: 0 })],
  [
    'laser',
    'Lasers',
    'Get off the glowing line',
    () => {
      box('#ff5fd0', -13, -40, 26, 80, 6)
      box('#ffffff', -5, -40, 10, 80, 4)
    },
  ],
  ['cloud', 'Cloud pads', 'They throw you up, so aim for them', () => skins.cloud()],
  ['comet', 'Shooting stars', 'Move away from the arrow', () => skins.comet({ r: 24, spin: 0.4 })],
  [
    'planet',
    'Planets',
    'They bend your path as you fly',
    () => {
      x.scale(0.8, 0.8)
      skins.planet({ n: 1 })
    },
  ],
]

const obsOf = (o) =>
  [
    o.crack && 'crack',
    o.bump,
    o.slide && 'slide',
    o.wind && 'wind',
    o.drift,
    o.rock,
    o.dark && 'dark',
    o.wave && 'wave',
    o.fade && 'fade',
    o.lift && 'lift',
    o.bolt,
    o.planet && 'planet',
  ].filter(Boolean)

const PERKS = [
  ['boost', 'Boost star', 'Hold until it is full, then let go'],
  ['freeze', 'Freeze star', 'Freezes the water, so you can bounce on it'],
  ['gold', 'Golden star', 'Shoots you up through everything'],
  ['magnet', 'Magnet', 'Grabs stars from further away'],
  ['double', 'Double stars', 'Every new star pays 2'],
  ['feather', 'Feather', 'You fall more slowly'],
  ['drain', 'Drain', 'Pushes the water down'],
  ['treasure', 'Treasure', '10 stars at once'],
  ['focus', 'Bigger gold', 'A wider gold mark'],
  ['clock', 'Slow time', 'Everything slows down'],
  ['giant', 'Giant', 'Get big and smash through dangers'],
  ['turbo', 'Turbo', 'You swing and fly much faster'],
  ['spring', 'Trampoline', 'The water bounces you back up'],
  ['touch', 'Golden touch', 'Every release is a Perfect'],
  ['jackpot', 'Jackpot', '5 to 30 stars, you never know'],
  ['wish', 'Wish', 'Adds 3 to your Perfect streak'],
  ['rocket', 'Rocket', 'Shoots you upwards'],
  ['portal', 'Portal', 'Jumps you up the screen'],
  ['loot', 'Water coin', 'Dive for it, but mind the water'],
  ['nitro', 'Nitro', 'Five Perfects in a row'],
  ['comet', 'Comet mode', 'Three nitros without breaking the streak'],
]

const flame = (big) => {
  x.save()
  x.rotate(-TAU / 4 + 0.5)
  for (const [c, l, w] of big
    ? [
        ['#5f7bff', 78, 24],
        ['#5fe3ff', 58, 19],
        ['#ffffff', 36, 13],
      ]
    : [
        ['#ff5a3c', 62, 23],
        ['#ffdf3d', 46, 18],
        ['#fff6d0', 28, 13],
      ]) {
    x.fillStyle = c
    x.beginPath()
    x.moveTo(12, -w)
    x.quadraticCurveTo(-l * 0.4, -w * 0.8, -l, 0)
    x.quadraticCurveTo(-l * 0.4, w * 0.8, 12, w)
    x.arc(12, 0, w, TAU / 4, -TAU / 4, true)
    x.fill()
  }
  x.restore()
  x.save()
  x.translate(6, -10)
  x.scale(0.62, 0.62)
  hero(pose(0, 0), { wing: pickOf('wing'), hat: hats[0] })
  x.restore()
}

const INDEX = {
  world: {
    name: 'Biomes',
    list: () =>
      (pages.world ??= worlds.map((w, i) => ({
        key: 'w' + i,
        i,
        name: w.name,
        tip: i ? w.tip : 'Where every climb starts',
        hint: 'Reach ' + w.at + ' to find it',
        pay: 50 + i * 10,
      }))),
  },
  risk: {
    name: 'Obstacles',
    list: () =>
      (pages.risk ??= OBS.map(([id, name, tip, f]) => {
        const i = worlds.findIndex((w) => obsOf(w.ob).includes(id))
        return { key: 'd:' + id, i, name, tip, hint: 'It waits in ' + worlds[i].name, pay: 15, draw: f }
      })),
  },
  perk: {
    name: 'Boosts',
    list: () =>
      (pages.perk ??= PERKS.map(([id, name, tip]) => ({
        key: 'b:' + id,
        i: 0,
        name,
        tip,
        hidden: id === 'comet',
        hint:
          id === 'comet'
            ? 'Something happens if you never miss'
            : id === 'nitro'
              ? 'Try a streak of Perfects'
              : 'Grab one to add it',
        pay: id === 'comet' ? 150 : id === 'nitro' ? 30 : 15,
        draw: () =>
          id === 'loot'
            ? (disc(0, 4, 33, '#c97a00'),
              disc(0, 0, 33, '#ffb81f'),
              disc(0, 0, 26, '#ffe26a'),
              paper(x, 14, 'plain', true, '#ffffff', false))
            : id === 'nitro' || id === 'comet'
              ? flame(id === 'comet')
              : paper(x, 27, id, true, looks[id], false),
      }))),
  },
}

INDEX.suit = {
  name: 'Sets',
  list: () =>
    (pages.suit ??= inPlay.map((q) => ({
      key: 's:' + q.id,
      i: 0,
      name: q.name + ' set',
      tip: 'Own rope, sparks and comet',
      hint: q.mythic
        ? 'A Mythic set. One pull in 1,000 finds one'
        : q.won
          ? q.name + ' set: win its ' + piecesOf(q).length + ' pieces in the shop'
          : q.starter
            ? q.name + ' set: in the starter pack'
            : q.name + ' set: some weeks in the shop',
      pay: q.mythic ? 1000 : q.won ? 150 : 50,
      sky: q.sky[1],
      draw: () => doll({ wing: q.ball, aura: q.aura, rim: q.rim, hat: q.hat || hats[0] }, { lx: 0 }),
    }))),
}

const pages = {},
  plates = new Map()

const knows = (k) =>
  k[0] === 'w'
    ? +k.slice(1) <= (mem.far || 0)
    : k[0] === 's'
      ? pair(k.slice(2)).every(open)
      : mem.met.includes(k)

const meet = (k) => {
  if (!mem.met.includes(k)) mem.met.push(k)
}

const owing = () =>
  Object.values(INDEX).some((v) => v.list().some((e) => knows(e.key) && !mem.claimed.includes(e.key)))

const plate = (e) => {
  let c = plates.get(e.key)
  if (!c) {
    c = document.createElement('canvas')
    c.width = 216
    c.height = 150
    onto(c.getContext('2d'), () => {
      const w = worlds[e.i]
      x.fillStyle = e.sky ? e.sky : e.key[0] === 'b' ? '#3d5cf2' : paintSky(x, e.i, 150)
      x.fillRect(0, 0, 216, 150)
      if (!e.draw) {
        const t = tile(e.i),
          k = t.width / 900
        x.drawImage(t, 0, 60 * k, t.width, 625 * k, 0, 0, 216, 150)
        sea(x, 118, -10, 236, 170, 0, 1, 0.5, w)
      } else {
        x.translate(108, 64)
        x.scale(1.25, 1.25)
        x.lineCap = x.lineJoin = 'round'
        e.draw()
      }
    })
    plates.set(e.key, c)
  }
  const o = make('canvas')
  o.width = 216
  o.height = 150
  o.getContext('2d').drawImage(c, 0, 0)
  return o
}

Object.assign(views, {
  index(box) {
    const list = INDEX[book].list(),
      scene = make('div'),
      c = make('canvas'),
      tag = make('div'),
      pill = make('i'),
      name = make('b'),
      sub = make('span'),
      tray = make('div', null, 'tray'),
      known = (e) => knows(e.key),
      due = (e) => known(e) && !mem.claimed.includes(e.key),
      owed = () => list.filter(due)
    const go = act(
      '',
      () => {
        const l = owed(),
          n = l.reduce((a, e) => a + e.pay, 0)
        if (!n) return
        mem.bank += n
        mem.claimed.push(...l.map((e) => e.key))
        save()
        dress()
        buzz([20, 30, 60])
        ;[0, 4, 7, 12, 16].forEach((n, i) =>
          tone(523 * 2 ** (n / 12), 523 * 2 ** (n / 12), 0.4, 'triangle', 0.13, i * 0.06),
        )
        leafing = true
        show('index')
        stand.cheer = 0
      },
      'wide',
    )
    scene.id = 'scene'
    c.id = 'show'
    tag.id = 'tag'
    tag.append(pill, name, sub)
    pill.style.cssText = 'background:#ffdf3d;color:#1c2060'
    if (!leafing || !list.includes(leaf_)) leaf_ = owed().at(-1) || list.filter(known).at(-1) || list[0]
    leafing = false
    const reel = make('div', null, 'reel'),
      track = make('div')
    let at = -1,
      from = null,
      moved = 0
    const lay = (x = 0) => {
      track.style.transform = 'translateX(' + (-(at * 66 + 36) + x) + 'px)'
    }
    const pick = (i, quiet) => {
      i = clamp(i, 0, list.length - 1)
      const e = list[i],
        k = known(e),
        n = owed().reduce((a, e) => a + e.pay, 0)
      if (i !== at && !quiet) {
        stand.hop = 0
        tone(520 + i * 14, 560 + i * 14, 0.08, 'triangle', 0.08)
        buzz(6)
      }
      at = i
      leaf_ = e
      lay()
      for (const b of track.children) b.setAttribute('aria-pressed', b.item === e)
      back.disabled = !i
      next.disabled = i === list.length - 1
      back.style.opacity = i ? 1 : 0.3
      next.style.opacity = i < list.length - 1 ? 1 : 0.3
      pill.style.visibility = due(e) ? '' : 'hidden'
      pill.textContent = '+' + e.pay + ' stars'
      name.textContent = k ? e.name : e.hidden ? 'A secret' : 'Not found yet'
      sub.textContent = k ? e.tip : e.hint
      go.disabled = !n
      go.className = 'wide' + (n ? ' hot' : '')
      if (n) go.innerHTML = 'Collect ' + n + COIN
      else
        go.textContent = list.every(known)
          ? 'All ' + list.length + ' found'
          : list.filter(known).length + ' of ' + list.length + ' found'
    }
    const back = arrow(LEFT, 'Previous', () => pick(at - 1), 'turn'),
      next = arrow(RIGHT, 'Next', () => pick(at + 1), 'turn')
    back.style.left = '16px'
    next.style.right = '16px'
    list.forEach((e, i) => {
      const k = known(e),
        b = make('button', null, due(e) ? 'due' : '')
      b.item = e
      b.setAttribute('aria-label', k ? e.name : 'Not found yet')
      b.append(k ? plate(e) : make('span', '?'))
      b.addEventListener('click', () => {
        if (moved < 8) pick(i)
      })
      track.append(b)
    })
    for (const [el, live] of [
      [reel, 1],
      [c, 0],
    ]) {
      el.addEventListener('pointerdown', (e) => {
        from = e.clientX
        moved = 0
      })
      el.addEventListener('pointermove', (e) => {
        if (from === null) return
        const m = (e.clientX - from) / Z
        moved = Math.max(moved, Math.abs(m))
        if (live && moved >= 8) {
          track.className = 'drag'
          lay(m)
        }
      })
      for (const k of ['pointerup', 'pointercancel', 'pointerleave'])
        el.addEventListener(k, (e) => {
          if (from === null) return
          const m = (e.clientX - from) / Z
          from = null
          track.className = ''
          if (moved < 8) return
          pick(at - (live ? Math.round(m / 66) : Math.sign(m) * (Math.abs(m) > 30)))
        })
      el.addEventListener(
        'wheel',
        (e) => {
          const t = performance.now(),
            d = e.deltaY + e.deltaX
          if (t - wheel > 110 && Math.abs(d) > 8) {
            wheel = t
            pick(at + (d > 0 ? 1 : -1))
          }
        },
        { passive: true },
      )
    }
    const top = tabs(
      Object.entries(INDEX).map(([k, v]) => [k, v.name]),
      book,
      (k) => {
        book = k
        show('index')
      },
    )
    top.className = 'tabs top'
    reel.append(track)
    scene.append(c, tag, back, next, top)
    tray.append(reel, go)
    box.append(scene, tray)
    pick(list.indexOf(leaf_), 1)
  },
})
