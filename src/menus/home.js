const CHEST =
  '<svg viewBox="0 0 48 44"><path d="M5 19c0-9 5-14 12-14h14c7 0 12 5 12 14z" fill="#ffb81f"/><path d="M4 19h40v18a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="#ee8a1d"/><path d="M4 19h40v5H4z" fill="#c9650c"/><rect x="18" y="14" width="12" height="16" rx="4" fill="#fff"/><circle cx="24" cy="21" r="3" fill="#ee8a1d"/></svg>'

const SUN =
    '<svg viewBox="0 0 24 24" fill="#ffdf3d"><circle cx="12" cy="12" r="5"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100" stroke="#ffdf3d" stroke-width="2.600" stroke-linecap="round"/></svg>',
  CAL =
    '<svg viewBox="0 0 24 24"><rect x="3" y="4.500" width="18" height="16.500" rx="4" fill="#8fe6ff"/><path d="M3 10h18" stroke="#171b52" stroke-width="2"/><path d="M8 2.500v4M16 2.500v4" stroke="#8fe6ff" stroke-width="3" stroke-linecap="round"/><path d="M8.500 15.500l2.500 2.300 4.500-4.300" fill="none" stroke="#171b52" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const hoursLeft = () => {
    const d = new Date()
    return 24 - d.getHours()
  },
  timeLeft = (w) =>
    w === 'day'
      ? hoursLeft() + (hoursLeft() === 1 ? ' hour' : ' hours') + ' left'
      : ((n) => (n === 1 ? 'Last day' : n + ' days left'))(7 - ((span() + 3) % 7))

const task = (q, r) => {
  const d = make('div', null, 'task' + (q.done ? ' did' : '')),
    v = Math.min(q.p, q.n),
    m = make('div', null, 'meter'),
    i = make('i'),
    t = make('div'),
    b = make('b')
  i.style.width = (v / q.n) * 100 + '%'
  m.append(i)
  b.innerHTML = q.done
    ? '<svg viewBox="0 0 24 24"><path d="M4 12.500l5.500 5.500L20 7" fill="none" stroke="#1c2060" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : r + COIN
  t.append(make('span', kinds[q.k].say(q.n)), b)
  d.append(t)
  if (!q.done) {
    d.append(m, make('small', v + ' of ' + q.n))
  }
  return d
}

const buildSide = () => {
  for (const [w, id, name, icon] of [
    ['day', 'b-day', 'Daily', SUN],
    ['week', 'b-week', 'Weekly', CAL],
  ]) {
    const b = $(id),
      l = mem[w].list,
      n = l.filter((q) => q.done).length,
      h = make('div', null, 'cap'),
      i = make('i'),
      c = make('em', n + '/3'),
      L = make('div', null, 'list')
    i.innerHTML = icon
    b.textContent = ''
    h.append(i, make('strong', name), c)
    l.forEach((q, j) => L.append(task(q, PAY[w][j])))
    const f = make('div', null, 'prize')
    f.innerHTML = CHEST
    f.append(
      make(
        'span',
        n === 3 ? 'Chest won' : w === 'day' ? 'All 3: a chest, then 3 more' : 'All 3 done: 3 chests',
      ),
    )
    L.append(f)
    b.append(h, L)
    b.classList.toggle('full', n === 3)
    b.setAttribute('aria-label', name + ' challenges, ' + n + ' of 3 done')
  }
  const d = $('b-deal'),
    q = weekly()
  d.hidden = !MONEY
  if (d.look !== q.id) {
    d.look = q.id
    d.textContent = ''
    const f = make('div', null, 'cap')
    f.append(thumb('wing', q.ball), make('strong', q.name), make('em', 'New'))
    d.append(f)
  }
  d.setAttribute('aria-label', q.name + ' set')
  d.querySelector('em').textContent = owns(q.id) ? 'Yours' : timeLeft('week').replace(' left', '')
  twistCard()
  const c = $('b-chest')
  c.hidden = !mem.chests
  c.innerHTML = '<div class="cap"><i>' + CHEST + '</i><strong>Open</strong><em>' + mem.chests + '</em></div>'
  c.setAttribute('aria-label', 'Open ' + mem.chests + (mem.chests === 1 ? ' chest' : ' chests'))
}

const dress = () => {
  document.body.dataset.state = state
  deal()
  if (state !== 'play') buildSide()
  const ready = mem.bank >= price() && eggs().length > 0,
    n = mem.chests,
    g = $('gift')
  g.hidden = !ready && !n
  g.classList.toggle('calm', !!trying)
  g.innerHTML = n ? CHEST + (n > 1 ? 'Open ' + n + ' chests' : 'Open your chest') : 'Pull for a new look'
  if (state === 'dead') {
    const live = !G.second && G.score - G.begin >= 100 && canAd('gift'),
      two = !haul.twice && haul.gain > 0 && canAd('gift')
    $('more').hidden = !live || !!trying
    $('twice').hidden = !!trying || (!two && !haul.twice)
    $('twice').disabled = !!haul.twice
    $('twice').innerHTML = haul.twice ? 'Stars doubled' : AD + 'Double stars'
    if (live || two || haul.twice) g.hidden = true
    if (trying) {
      g.hidden = false
      g.textContent = 'Keep the ' + trying.q.name + ' set'
    }
  }
  const k = starts()
  $('from').hidden = !mem.far
  $('where').textContent = 'Start: ' + worlds[k].name
  $('from').style.background = flat(k)
  $('b-less').disabled = !k
  $('b-more').disabled = k === mem.far
  $('b-shop').classList.toggle('ripe', ready)
  $('pic').hidden = !canShare
  $('fresh').hidden = true
  $('dot').hidden = !owing()
  $('b-isle').classList.toggle('new', Math.min(mem.far || 0, keepsakes.length - 1) > isle().seen)
}
