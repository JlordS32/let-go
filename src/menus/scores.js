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

const REFUSED = {
  taken: 'That name is taken.',
  letters: 'Use 2 to 14 letters or numbers.',
  word: 'Pick a different name.',
  busy: 'Too many tries. Try again in an hour.',
  offline: 'No connection. Try again.',
}

const nameTag = (box, open) => {
  const form = make('form', null, 'tag'),
    named = mem.me?.name
  if (named && !open) {
    form.append(
      make('span', 'You are ' + named),
      act('Change', () => {
        const e = nameTag(box, true)
        form.replaceWith(e)
        e.querySelector('input').focus()
      }),
    )
    form.lastChild.type = 'button'
    return form
  }
  const field = make('input'),
    go = make('button', named ? 'Save' : 'Join', 'hot'),
    note = make('small')
  Object.assign(field, { maxLength: 14, placeholder: 'Your name', autocomplete: 'off', value: named || '' })
  field.setAttribute('aria-label', 'Your name on the leaderboard')
  field.setAttribute('enterkeyhint', 'done')
  note.setAttribute('role', 'status')
  form.append(field, go, note)
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (go.disabled) return
    go.disabled = true
    const no = await sign(field.value)
    go.disabled = false
    if (no) note.textContent = REFUSED[no] || REFUSED.offline
    else {
      tone(660, 990, 0.12, 'triangle', 0.14)
      if (panel === 'runs') show('runs')
    }
  })
  return form
}

const place = (q) => {
  const e = make('li', null, q.me ? 'new' : '')
  e.append(
    make('b', q.rank.toLocaleString('en')),
    thumb('wing', wings.find((w) => w.id === q.ball) || wings[0]),
    make('span', q.name),
    make('strong', q.score.toLocaleString('en')),
  )
  return e
}

const worldwide = async (box, today) => {
  const ol = make('ol', null, 'league'),
    note = make('p', 'Loading')
  box.append(nameTag(box), note, ol)
  const live = () => panel === 'runs' && ol.isConnected
  try {
    await post()
    const r = await ask('top_scores', { p_player: myId(), p_today: today })
    if (!live()) return
    note.remove()
    r.rows.forEach((q) => ol.append(place(q)))
    const s = r.me,
      rank = s && (today ? s.rank_today : s.rank)
    if (!r.rows.length)
      ol.before(make('p', today ? 'No scores yet today. Be the first.' : 'No scores yet. Be the first.'))
    if (s?.name && rank && !r.rows.some((q) => q.me)) {
      const mineRow = make('ol', null, 'league own')
      mineRow.append(
        place({ rank, name: s.name, ball: mem.look.wing, score: today ? s.today : s.best, me: true }),
      )
      ol.after(mineRow)
    }
    ol.querySelector('.new')?.scrollIntoView({ block: 'nearest' })
  } catch {
    if (!live()) return
    note.textContent = 'No connection. Your scores will be sent later.'
    note.after(act('Try again', () => show('runs'), 'wide'))
  }
}

Object.assign(views, {
  runs(box) {
    box.append(
      tabs(
        online()
          ? [
              ['world', 'World'],
              ['now', 'Today'],
              ['race', 'Rivals'],
              ['all', 'Yours'],
            ]
          : [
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
    if (board === 'world' || board === 'now') return void worldwide(box, board === 'now')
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
