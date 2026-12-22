const bank = () => {
  paused = false
  count = 0
  hide()
  G.cause = 'Ended from the pause page'
  die()
}

Object.assign(views, {
  pause(box) {
    const q = G.quest,
      dareRow = make('div', null, 'dare' + (q.done ? ' done' : '')),
      bar = make('div', null, 'meter'),
      fill = make('i'),
      go = act(
        null,
        () => {
          hide()
          resume()
        },
        'go',
      ),
      row = make('div', null, 'trio'),
      small = (k, name, f) => {
        const b = act(null, f)
        b.append(glyph(k), make('b', name))
        row.append(b)
      }
    fill.style.width = (q.done ? 100 : clamp((q.v / q.n) * 100, 0, 100)) + '%'
    bar.append(fill)
    dareRow.append(
      make('span', dare([q.k, q.n])),
      make('b', q.done ? 'Done' : Math.floor(q.v) + '/' + q.n),
      bar,
    )
    go.append(glyph('play'), make('b', 'Resume'))
    const score = make('div', null, 'tally')
    score.append(make('b', climbed()), make('span', G.w.name))
    box.append(score, go)
    small('again', 'Restart', () => {
      bank()
      reset()
      start()
    })
    small('gear', 'Settings', () => show('set'))
    small('flag', 'End run', bank)
    box.append(row, dareRow)
    const had = Object.keys(G.build)
    if (had.length) {
      const r = make('div', null, 'had')
      for (const k of had) {
        const s = make('span')
        s.append(chip(k, 44), make('b', BUILD[k].name + (G.build[k] > 1 ? ' x' + G.build[k] : '')))
        r.append(s)
      }
      box.append(r)
    }
  },
  pick(box) {
    const d = make('div', null, 'cards')
    G.hand.forEach((k, i) => {
      const q = BUILD[k],
        n = G.lv(k),
        b = act(null, () => {
          if (performance.now() - G.shown > 450) choose(k)
        }),
        t = make('div'),
        l = make('i')
      b.style.setProperty('--c', q.c)
      if (q.wild) b.classList.add('wild')
      if (!q.wild) for (let j = 0; j < 3; j++) l.append(make('u', null, j < n ? 'on' : j === n ? 'next' : ''))
      t.append(make('strong', q.name), make('small', q.tip), l)
      b.append(reel(k), t)
      d.append(b)
    })
    box.append(d)
    if (!G.swapped && G.lit.length + G.paid >= SWAP) {
      const b = act(null, swapCards, 'swap')
      b.innerHTML = 'New cards' + '<small>' + COIN + SWAP + ' from this run</small>'
      box.append(b)
    }
  },
})
