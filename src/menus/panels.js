let look = null

let leaf_ = null,
  leafing = false,
  book = 'world',
  wheel = 0,
  roll = null

const views = {}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const show = (k) => {
  const same = panel === k,
    full = FULL.includes(k)
  if (full && !same) stand.hop = 0
  if (k !== 'shop') roll = null
  if (k === 'shop' && !same && !roll) roll = null
  panel = k
  if (!same) track('menu.open', { menu: k })
  $('veil').className = full
    ? 'full' + (k === 'shop' ? ' vault' : k === 'sets' ? ' rack' : '')
    : k === 'goal' || k === 'gift'
      ? 'dark'
      : k === 'pick'
        ? 'dark pick'
        : k === 'pause' || k === 'set'
          ? 'dark desk'
          : ''
  if (full) {
    $('purse').innerHTML = COIN + (mem.bank - pending())
    $('purse').disabled = k === 'shop'
  }
  $('head').textContent = {
    goal: 'Challenges',
    gift: 'Daily gift',
    moth: 'Your ball',
    shop: roll?.chest ? (roll.got.length > 1 ? 'Chests' : 'Chest') : 'Shop',
    index: 'Index',
    isle: 'Your island',
    sets: 'Sets',
    runs: 'Best runs',
    set: 'Settings',
    look: 'Menu background',
    pause: 'Paused',
    pick: 'Pick one',
  }[k]
  $('shut').hidden = k === 'pause' || k === 'pick'
  const b = $('inner')
  b.textContent = ''
  views[k](b)
  if (full) {
    const t = b.querySelector('.tray')
    if (t) {
      const d = make('div', null, k === 'index' ? 'dock bare' : 'dock')
      t.replaceWith(d)
      d.append(t)
    }
  }
  $('veil').hidden = false
  if (!same)
    (k === 'pick' ? $('head') : k === 'pause' ? b.querySelector('button') : $('shut')).focus({
      preventScroll: true,
    })
}
