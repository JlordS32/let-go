Object.assign(views, {
  moth(box) {
    const items = () => closet[tab][1],
      rows = innerHeight / Z > 820 ? 3 : 2,
      won = (q) => q.need[0] === 'egg' || q.need[0] === 'pull' || q.need[0] === 'with',
      l0 = items(),
      by = (a, b) => a.rare - b.rare,
      list = [
        ...l0.filter(open),
        ...l0.filter((q) => !open(q) && won(q)).sort(by),
        ...l0.filter((q) => !open(q) && !won(q)).sort(by),
      ]
    mem.seen = [
      ...new Set([
        ...(mem.seen || []),
        ...Object.values(closet).flatMap(([, m]) => m.filter(open).map((q) => keyOf(m, q))),
      ]),
    ]
    save()
    dress()
    let now = pickOf(tab)
    look = null
    const scene = make('div'),
      c = make('canvas'),
      tag = make('div'),
      pill = make('i'),
      badge = make('i', null, 'suit'),
      name = make('b'),
      sub = make('span'),
      tray = make('div', null, 'tray'),
      go = act(
        '',
        () => {
          if (open(now)) {
            for (const o of piecesOf(setOf(now.set))) if (open(o.q)) mem.look[o.k] = o.q.id
            save()
            stand.hop = 0
            climb5(5, 5, 0.18)
            tell()
          } else if (now.need[0] === 'set') {
            rack = setOf(now.need[1]).starter ? 'starter' : 'week'
            show('sets')
          } else show('shop')
        },
        'wide',
      )
    scene.id = 'scene'
    c.id = 'show'
    tag.id = 'tag'
    tag.append(pill, badge, name, sub)
    const tell = () => {
      const has = open(now),
        k = now.need[0],
        suit = k === 'set' && setOf(now.need[1]),
        w = k === 'world' && worlds[now.need[1]],
        r = RARE[now.rare],
        group = now.set && setOf(now.set),
        of = group && pair(now.set),
        got = group && of.filter(open).length,
        both2 = group && got > 1,
        full = both2 && worn(group) === got
      name.textContent = now.name
      pill.textContent = now.rare === 4 ? '' : r.name
      if (now.rare === 4)
        [...r.name].forEach((t, i) => {
          const u = make('u', t)
          u.style.color = RAINBOW[i + (i > 4)]
          pill.append(u)
        })
      badge.hidden = !group
      if (group) badge.textContent = group.name + ' set, ' + got + ' of ' + of.length
      pill.style.background = r.d
      pill.className = now.rare === 4 ? 'rainbow' : ''
      sub.textContent =
        has && group
          ? got < 2
            ? 'Two pieces switch on its rope'
            : got < of.length
              ? 'One more piece switches on its comet'
              : 'Rope, sparks and comet'
          : has
            ? l0.filter(open).length + ' of ' + l0.length + ' collected'
            : won(now)
              ? 'Win it in the shop'
              : w
                ? 'Lives in ' + w.name
                : asks[k](now.need[1])
      const there = suit && (suit.starter || suit === weekly())
      go.disabled = has ? !both2 || full : !(won(now) || there)
      go.className = 'wide' + (go.disabled ? '' : ' hot')
      go.textContent = has
        ? both2 && !full
          ? got === of.length
            ? 'Wear the full set'
            : 'Wear ' + got + ' pieces'
          : full
            ? 'Wearing the set'
            : tab === 'voice'
              ? 'Playing this'
              : 'Wearing this'
        : won(now)
          ? 'Go to the shop'
          : suit
            ? there
              ? 'See the ' + suit.name + ' set'
              : 'Back another week'
            : w
              ? 'Reach ' + w.name + ' at ' + w.at
              : Math.min(have(k), now.need[1]) + ' of ' + now.need[1]
      for (const e of pg.grid.children) e.setAttribute('aria-pressed', e.item === now)
    }
    const pick = (q) => {
      now = q
      stand.hop = 0
      if (open(q)) {
        mem.look[tab] = q.id
        save()
        look = null
        if (tab === 'voice') listen(q)
        else tone(784, 784, 0.15, 'triangle', 0.1)
        buzz(8)
      } else {
        look = { k: tab, q }
        if (tab === 'voice') listen(q)
        else tone(330, 300, 0.12, 'triangle', 0.08)
      }
      pg.find(q)
      tell()
    }
    const pg = pager(
      list,
      rows * 4,
      (q) => {
        const b = make('button', null, open(q) ? '' : won(q) || tab === 'voice' ? 'sale lock' : 'shut lock')
        b.style.setProperty('--r', RARE[q.rare].c)
        b.setAttribute('aria-label', q.name + ', ' + RARE[q.rare].name + (open(q) ? '' : ', locked'))
        b.dataset.rare = q.rare
        b.append(thumb(tab, q))
        if (q.rare === 4) b.append(hem())
        if (q.set) b.append(make('em', 'Set'))
        return b
      },
      pick,
      () => tell(),
    )
    c.addEventListener('pointerdown', (e) => {
      stand.poke = 0
      try {
        c.setPointerCapture(e.pointerId)
      } catch {}
      tone(300, 520, 0.12, 'sine', 0.14)
      buzz(10)
    })
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect()
      stand.x = ((e.clientX - r.left) / r.width) * 2 - 1
      stand.y = ((e.clientY - r.top) / r.height) * 2 - 1
      stand.seen = idle
    })
    const step = (d) => {
        const l = list.filter(open),
          i = l.indexOf(now)
        pick(l[(i < 0 ? 0 : i + d + l.length) % l.length])
      },
      a = arrow(LEFT, 'Previous one you have', () => step(-1), 'turn'),
      z = arrow(RIGHT, 'Next one you have', () => step(1), 'turn')
    a.style.left = '16px'
    z.style.right = '16px'
    const dice = act(null, () => {
      for (const k in closet) {
        const l = closet[k][1].filter(open)
        mem.look[k] = l[Math.floor(Math.random() * l.length)].id
      }
      save()
      look = null
      pick(pickOf(tab))
    })
    dice.id = 'dice'
    dice.setAttribute('aria-label', 'Random outfit')
    dice.innerHTML =
      '<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#fff"/><g fill="#3353f0"><circle cx="8" cy="8" r="1.9"/><circle cx="16" cy="8" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="8" cy="16" r="1.9"/><circle cx="16" cy="16" r="1.9"/></g></svg>'
    scene.append(c, tag, a, z, dice)
    tray.append(
      tabs(
        Object.entries(closet).map(([k, v]) => [k, v[0]]),
        tab,
        (k) => {
          tab = k
          show('moth')
        },
      ),
      pg.grid,
      pg.flip,
      go,
    )
    box.append(scene, tray)
    pg.find(now)
    tell()
  },
})
