Object.assign(views, {
  runs(box) {
    const list = mem.runs.filter((q) => board === 'all' || sameDay(q)).slice(0, 10)
    box.append(
      tabs(
        [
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
