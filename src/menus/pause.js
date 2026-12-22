Object.assign(views, {
  pause(box) {
    const d = make('div', null, 'stack')
    d.append(
      act(
        'Resume',
        () => {
          hide()
          resume()
        },
        'hot',
      ),
      act('Start again', () => {
        home()
        start()
      }),
      act('Settings', () => show('set')),
      act('Quit to home', home),
    )
    box.append(
      make('p', 'Challenge in ' + G.w.name + ': ' + dare(G.w.quest) + (G.quest.done ? '. Done!' : '')),
      d,
    )
    const had = Object.keys(G.build)
    if (had.length) {
      const r = make('div', null, 'had')
      for (const k of had) {
        const s = make('span')
        s.append(chip(k, 44), make('b', G.build[k] > 1 ? 'x' + G.build[k] : ''))
        s.title = BUILD[k].name
        r.append(s)
      }
      box.append(make('p', 'Your build'), r)
    }
    box.append(make('p', 'Quitting drops this run. It will not be saved.'))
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
      if (q.wild) l.append(make('em', 'Changes the rules'))
      else for (let j = 0; j < 3; j++) l.append(make('u', null, j < n ? 'on' : j === n ? 'next' : ''))
      t.append(make('strong', q.name), make('small', q.tip), l)
      b.append(chip(k), t)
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
