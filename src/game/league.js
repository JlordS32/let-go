const LEAGUE = {
  url: 'https://wlkeefewwdowvdtsrqgd.supabase.co/rest/v1/rpc/',
  key: 'sb_publishable_ryOXLn-dXVdztH7zLiU7Uw_qdhdWjN3',
}

const online = () => !window.Phone && !window.bot && !window.alone

let ticket = null,
  standing = null

const ask = async (name, body) => {
  const stop = new AbortController(),
    t = setTimeout(() => stop.abort(), 8000)
  try {
    const r = await fetch(LEAGUE.url + name, {
      method: 'POST',
      headers: { apikey: LEAGUE.key, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: stop.signal,
    })
    if (!r.ok) throw new Error('League said ' + r.status)
    return r.status === 204 ? null : await r.json()
  } finally {
    clearTimeout(t)
  }
}

const myId = () => {
  mem.me ??= { id: crypto.randomUUID(), name: '' }
  return mem.me.id
}

const enter = () => {
  ticket = null
  standing = null
  if (!online() || twist) return
  const run = crypto.randomUUID()
  ticket = run
  ask('begin_run', { p_player: myId(), p_run: run }).catch(() => {
    if (ticket === run) ticket = null
  })
}

const post = async () => {
  if (post.busy) return
  post.busy = true
  try {
    while (mem.due?.length) {
      const q = mem.due[0],
        r = await ask('end_run', { p_player: myId(), p_run: q.run, p_score: q.s, p_ball: mem.look.wing })
      mem.due = mem.due.filter((o) => o !== q)
      save()
      if (r?.refused) track('league.refused', { why: r.refused, score: q.s })
      else {
        standing = r
        rankCard()
      }
    }
  } catch {
    track('league.offline')
  } finally {
    post.busy = false
  }
}

const rankRun = (s) => {
  if (!ticket || s < 1) return
  mem.due = [...(mem.due || []), { run: ticket, s }].slice(-5)
  ticket = null
  save()
  post()
}

const sign = async (name) => {
  try {
    const r = await ask('set_name', { p_player: myId(), p_name: name })
    if (r.refused) return r.refused
    mem.me.name = r.name
    standing = r
    save()
    rankCard()
    return ''
  } catch {
    return 'offline'
  }
}

const nth = (n) => '#' + n.toLocaleString('en')

const rankCard = () => {
  const b = $('rank')
  b.hidden = !online()
  if (b.hidden) return
  const r = standing?.rank_today
  b.textContent = !mem.me?.name
    ? r
      ? 'Join at ' + nth(r)
      : 'Join the leaderboard'
    : r
      ? nth(r) + ' today'
      : 'Leaderboard'
}
