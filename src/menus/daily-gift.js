Object.assign(views, {
  gift(box) {
    const n = mem.gift.n % 7,
      week = make('div', null, 'week')
    WEEKDAYS.forEach((q, i) => {
      const d = make('div', null, i < n ? 'past' : i === n ? 'now' : ''),
        p = make('i')
      if (q.epic) p.append(chipOf(2))
      else p.innerHTML = q.stars ? COIN : chestPic(0)
      d.append(
        make('small', i === n ? 'Today' : 'Day ' + (i + 1)),
        p,
        make('b', q.epic ? 'Epic look' : q.stars ? q.stars : q.chests > 1 ? q.chests + ' chests' : 'Chest'),
      )
      week.append(d)
    })
    const b = act(
      'Take it',
      () => {
        const q = takeGift()
        hide()
        dress()
        if (!q) return
        climb5(5, 7, 0.22)
        buzz([30, 20, 60])
        if (q.chests) unbox()
        if (q.epic) reveal([draw1(Math.random() < 0.5 ? 'ball' : 'style', 2)], 1)
      },
      'hot',
    )
    box.append(week, b)
  },
})

const chipOf = (r) => {
  const c = document.createElement('canvas')
  c.width = c.height = 80
  onto(c.getContext('2d'), () => {
    x.translate(40, 40)
    glow(x, 0, 0, 44, RARE[r].c, 0.9)
    paper(x, 24, 'plain', true, RARE[r].c, false)
  })
  return c
}
