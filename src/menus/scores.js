const ladder = (box) => {
  const ol = make('ol', null, 'race'),
    n = beaten(),
    me = make('li', null, 'new')
  me.append(thumb('wing', pickOf('wing')), make('span', 'You'), make('small', have('best')), make('b'))
  const rows = RIVALS.map((q, i) => {
    const e = make('li', null, i < n ? 'past' : '')
    e.append(thumb('wing', q.q), make('span', q.name), make('small', q.at), make('b'))
    e.lastChild.innerHTML = i < n ? TICK : i === n ? '+' + q.pay + COIN : ''
    return e
  })
  rows.splice(n, 0, me)
  ol.append(...rows.reverse())
  box.append(ol)
  requestAnimationFrame(() => (ol.scrollTop = me.offsetTop - ol.offsetTop - ol.clientHeight / 2))
}

Object.assign(views, {
  runs(box) {
    box.append(
      tabs(
        [
          ['race', 'Rivals'],
          ['all', 'All time'],
          ['day', 'Today'],
        ],
        board,
        (k) => {
          board = k
          show('runs')
        },
      ),
    )
    if (board === 'race') return ladder(box)
    const list = mem.runs.filter((q) => board === 'all' || sameDay(q)).slice(0, 10)
    if (!list.length) box.append(make('p', 'No runs yet. Your best ones will show up here.'))
    const ol = make('ol')
    list.forEach((q, i) => {
      const e = make('li', null, q === mine ? 'new' : ''),
        d = new Date(q.t)
      e.append(
        make('span', i + 1),
        make('span', q.s),
        make(
          'small',
          (q.w ? 'From ' + worlds[q.w].name + ', ' : '') +
            (q.t ? d.getDate() + ' ' + months[d.getMonth()] : 'Earlier'),
        ),
        make('b', q.g),
      )
      ol.append(e)
    })
    box.append(ol)
    const t = mem.stat
    box.append(
      make(
        'p',
        t.runs +
          (t.runs === 1 ? ' run, ' : ' runs, ') +
          t.lanterns +
          ' stars grabbed, ' +
          t.perfects +
          ' Perfects. Longest combo ' +
          (t.combo || 0) +
          ', longest Perfect streak ' +
          (t.row || 0) +
          '. Scores are saved on this device.',
      ),
    )
  },
})
