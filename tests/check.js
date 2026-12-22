const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915)
  let failed = 0
  const expect = (name, ok) => {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name)
  }

  const challenges = await tab.evaluate(() => {
    const m = lab.mem
    const r = {}
    const dealt = JSON.stringify(m.day.list)
    lab.deal()
    r['challenges stay the same all day'] = dealt === JSON.stringify(m.day.list)
    r['three daily and three weekly'] = m.day.list.length === 3 && m.week.list.length === 3
    for (const q of m.day.list) q.p = q.n
    for (const q of m.week.list) q.n = 1e9
    m.chests = 0
    const first = lab.settle()
    r['daily rewards pay 200 stars and a chest'] = first.won === 200 && m.chests === 1
    r['streak starts'] = m.streak.n === 1
    r['rewards pay only once'] = lab.settle().won === 0 && m.chests === 1
    m.day.id--
    m.streak.last--
    lab.deal()
    r['a new day brings new challenges'] = m.day.list.every((q) => !q.done && !q.p)
    m.day.list[0].p = m.day.list[0].n
    lab.settle()
    r['streak grows the next day'] = m.streak.n === 2
    for (const q of m.week.list) q.p = q.n
    const week = lab.settle()
    r['weekly rewards pay 1,000 stars and three chests'] = week.won >= 1000 && week.chests >= 3
    m.chests = 0
    return r
  })
  for (const [name, ok] of Object.entries(challenges)) expect(name, ok)

  const shop = await tab.evaluate(() => {
    const m = lab.mem
    const r = {}
    m.bank = 50
    lab.pull(1)
    r['no pull without enough stars'] = m.bank === 50
    r['outlines are in the shop and can be turned off'] =
      lab.pool('style').some((o) => o.k === 'rim') && !lab.pool('style').some((o) => o.q.id === 'off')
    m.own = []
    const kinds = []
    for (let i = 0; i < 300; i++) kinds.push(lab.draw1('style').k)
    r['style machine never gives a ball'] = !kinds.includes('wing')
    r['style machine can be completed'] = lab.pool('style').every((q) => lab.open(q.q))
    r['ball machine is untouched by it'] = lab.pool('ball').every((q) => !lab.open(q.q))
    let epic = 0
    let legend = 0
    let longestEpic = 0
    let longestLegend = 0
    m.pity = { e: 0, l: 0 }
    for (let i = 0; i < 4000; i++) {
      if (i % 40 === 0) m.own = []
      const rare = lab.draw1('ball').q.rare
      epic = rare >= 2 ? 0 : epic + 1
      legend = rare === 3 ? 0 : legend + 1
      longestEpic = Math.max(longestEpic, epic)
      longestLegend = Math.max(longestLegend, legend)
    }
    r['Epic within 10 and Legendary within 50'] = longestEpic < 10 && longestLegend < 50
    return r
  })
  for (const [name, ok] of Object.entries(shop)) expect(name, ok)

  for (const panel of ['moth', 'shop', 'index', 'goal', 'runs', 'set']) {
    await tab.evaluate((k) => lab.show(k), panel)
    expect('opens ' + panel, await tab.isVisible('#sheet'))
    await tab.evaluate(() => goBack())
  }

  await tab.evaluate(() => {
    lab.reset()
    lab.press(lab.G.p)
    for (let i = 0; i < 60; i++) lab.tick(lab.STEP)
    lab.pickOne()
    document.querySelector('.cards button').click()
  })
  const perks = () => tab.evaluate(() => Object.keys(lab.G.build).length)
  expect('an accidental early tap picks nothing', (await perks()) === 0)
  await tab.waitForTimeout(500)
  await tab.keyboard.press('Escape')
  expect('the pick cannot be skipped by accident', await tab.isVisible('.cards'))
  await tab.click('.cards button:nth-child(2)')
  expect('a pick is kept', (await perks()) === 1)

  await tab.reload()
  await tab.waitForTimeout(500)
  const fall = await tab.evaluate(() => {
    const g = lab.G
    lab.reset()
    lab.press(g.p)
    lab.tick(lab.STEP)
    if (g.hook) g.up()
    const hearts = [g.safe]
    for (let i = 0; i < 120 * 90 && lab.state === 'play'; i++) {
      lab.tick(lab.STEP)
      if (g.safe !== hearts.at(-1)) hearts.push(g.safe)
    }
    return { hearts: hearts.join(), state: lab.state }
  })
  expect('hearts only go down: ' + fall.hearts, fall.hearts.startsWith('3,2,1') && fall.state !== 'play')

  await tab.evaluate(() => {
    const old = {
      swing: 5200,
      bank: 77,
      own: ['cat', 'ninja'],
      look: { wing: 'cat', trail: 'plain', hat: 'none' },
    }
    localStorage.setItem('let-go', JSON.stringify(old))
  })
  await tab.reload()
  await tab.waitForTimeout(500)
  const kept = await tab.evaluate(() => {
    const m = lab.mem
    return m.bank === 77 && m.own.includes('cat') && m.look.wing === 'cat' && m.swing === 5200
  })
  expect('an old save keeps its stars, balls and best height', kept)
  const earned = await tab.evaluate(() => {
    const ball = (name) => lab.wings.find((q) => q.name === name)
    return lab.mem.kept.includes('Coral') && lab.open(ball('Coral')) && lab.open(ball('Gold'))
  })
  expect('balls earned in an old save stay open', earned)
  expect('no errors on the page' + (errors.length ? ': ' + errors.join(' | ') : ''), !errors.length)

  await browser.close()
  console.log(failed ? failed + ' failed' : 'All passed')
  process.exit(failed ? 1 : 0)
}

main()
