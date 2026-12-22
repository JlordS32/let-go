const STEPS = [1.5, 2, 2.5, 3],
  SPAN = 90,
  SETTLE = 2.5

let res = clamp(mem.set.res || 2, STEPS[0], STEPS.at(-1))

const meter = { rest: SETTLE, gaps: [], work: [], run: [], jobs: [], trial: null, stuck: false, where: '' }

const mid = (l, k = 0.5) => [...l].sort((a, b) => a - b)[Math.floor(l.length * k)] || 0

const ms = (s) => Math.round(s * 10000) / 10

const resize = (to, why, gap, work) => {
  track('speed.' + why, { res: to, gap: ms(gap), work: Math.round(work * 10) / 10, state })
  res = to
  meter.rest = 1
  meter.gaps.length = meter.work.length = 0
}

const judgeSpeed = () => {
  const m = meter,
    gap = mid(m.gaps),
    work = mid(m.work),
    i = STEPS.indexOf(res),
    t = m.trial
  m.gaps.length = m.work.length = 0
  if (t) {
    m.trial = null
    const worse = t.up ? gap > t.gap * 1.08 : gap > t.gap * 0.92
    if (worse) {
      m.stuck = true
      return resize(t.from, 'back', gap, work)
    }
    mem.set.res = res
    soon()
    return
  }
  if (m.stuck) return
  if (gap > 0.0225 && work < gap * 600 && i > 0) {
    m.trial = { from: res, gap }
    return resize(STEPS[i - 1], 'drop', gap, work)
  }
  const sharp = devicePixelRatio || 1
  if (state === 'ready' && !panel && gap < 0.0172 && work < 6 && res < sharp && i < STEPS.length - 1) {
    m.trial = { from: res, gap, up: true }
    resize(STEPS[i + 1], 'raise', gap, work)
  }
}

const gauge = (d, work) => {
  const m = meter,
    where = state + (panel || '') + paused
  if (window.bot) return
  if (where !== m.where) {
    m.where = where
    m.rest = Math.max(m.rest, 0.8)
    m.gaps.length = m.work.length = 0
  }
  if (d >= 0.25) m.rest = Math.max(m.rest, 1)
  if (state === 'play' && !paused && m.run.length < 9000) {
    m.run.push(d)
    m.jobs.push(work)
  }
  if (m.rest > 0) return (m.rest -= d)
  m.gaps.push(d)
  m.work.push(work)
  if (m.gaps.length >= SPAN) judgeSpeed()
}

const speedNote = () => {
  const m = meter
  if (m.run.length > 200)
    track('speed.run', {
      res,
      mid: ms(mid(m.run)),
      slow: ms(mid(m.run, 0.95)),
      worst: ms(mid(m.run, 0.999)),
      work: Math.round(mid(m.jobs) * 10) / 10,
      busy: Math.round(mid(m.jobs, 0.95) * 10) / 10,
    })
  m.run.length = m.jobs.length = 0
}
