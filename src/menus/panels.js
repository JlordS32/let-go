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
    full = k === 'moth' || k === 'shop' || k === 'index' || k === 'isle'
  if (full && !same) stand.hop = 0
  if (k !== 'shop') roll = null
  if (k === 'shop' && !same && !roll) roll = null
  panel = k
  $('veil').className = full
    ? 'full' + (k === 'shop' ? ' vault' : '')
    : k === 'goal'
      ? 'dark'
      : k === 'pick'
        ? 'dark pick'
        : ''
  if (full) {
    $('purse').innerHTML = COIN + mem.bank
    $('purse').disabled = k === 'shop'
  }
  $('head').textContent = {
    goal: 'Challenges',
    moth: 'Your ball',
    shop: roll?.chest ? (roll.got.length > 1 ? 'Chests' : 'Chest') : 'Shop',
    index: 'Index',
    isle: 'Your island',
    runs: 'Best runs',
    set: 'Settings',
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
