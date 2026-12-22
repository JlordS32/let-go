const EVENTS = [
  'app.start',
  'app.hide',
  'app.show',
  'save.fail',
  'save.repair',
  'save.restore',
  'run.start',
  'run.end',
  'run.revive',
  'place.arrive',
  'rival.beaten',
  'heart.lost',
  'card.pick',
  'card.swap',
  'menu.open',
  'shop.pull',
  'shop.short',
  'chest.open',
  'gift.take',
  'set.buy',
  'set.try',
  'ad.show',
  'ad.done',
  'ad.skip',
  'sound.fail',
  'chore.fail',
  'speed.drop',
  'speed.back',
  'speed.raise',
  'speed.run',
  'share.fail',
  'error',
  'recover',
]

const LOGKEY = 'let-go-log',
  KEEP = 200

const diary = []

const track = (type, data) => {
  if (!EVENTS.includes(type)) throw new Error('Unknown event: ' + type)
  if (window.bot && type !== 'error' && type !== 'recover') return
  diary.push({ t: Date.now(), type, ...data })
  if (diary.length > KEEP) diary.shift()
}

const oldDiary = () => {
  try {
    const l = JSON.parse(localStorage.getItem(LOGKEY))
    return Array.isArray(l) ? l : []
  } catch {
    return []
  }
}

const stash = () => {
  try {
    localStorage.setItem(LOGKEY, JSON.stringify(diary.slice(-80)))
  } catch {}
}

const before = oldDiary()

const line = ({ t, type, ...data }) =>
  new Date(t).toISOString().slice(5, 19).replace('T', ' ') +
  ' ' +
  type +
  Object.entries(data)
    .map(([k, v]) => ' ' + k + '=' + v)
    .join('')

const report = () =>
  [
    'Let Go ' + VERSION,
    navigator.userAgent,
    innerWidth + 'x' + innerHeight + ' @' + devicePixelRatio,
    ...(before.length ? ['', 'Last time', ...before.map(line)] : []),
    '',
    'This time',
    ...diary.map(line),
  ].join('\n')

const trouble = (e, where) => {
  const words = String(e?.message || e).slice(0, 160),
    at = String(e?.stack || '')
      .split('\n')
      .slice(1, 3)
      .map((q) => q.trim().replace(/\(?file:.*\//, ''))
      .join(' < ')
  track('error', { where, words, at })
  stash()
}

window.addEventListener('error', (e) => trouble(e.error || e.message, 'page'))

window.addEventListener('unhandledrejection', (e) => trouble(e.reason, 'promise'))
