const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915)
  let failed = 0
  const expect = (name, ok) => {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name)
  }
  const say = (r) => Object.entries(r).forEach(([k, v]) => expect(k, v))
  await tab.evaluate(() => {
    window.bot = 1
    window.won = true
    window.shown = []
    window.Phone = {
      hasAd: () => true,
      showAd: (k) => {
        shown.push(k)
        adDone(won)
      },
    }
    window.lose = (score, on) => {
      if (!on) lab.reset()
      if (!on) lab.press(lab.G.p)
      const g = lab.G
      g.top = -score * 10
      g.score = score
      g.paid = 30
      while (lab.state === 'play') lab.tick(lab.STEP)
    }
  })
  say(
    await tab.evaluate(() => {
      const r = {}
      const q = lab.weekly()
      r['a set is not owned at the start'] = !lab.owns(q.id)
      lab.tryOn(q)
      r['a try dresses the ball'] = lab.pickOf('wing') === q.ball && lab.pickOf('trail') === q.trail
      lose(150, true)
      r['the set stays on at game over'] = lab.trying?.q === q
      lab.reset()
      r['a try ends after one run'] = !lab.trying && lab.pickOf('wing') !== q.ball
      lab.paidFor(q.id)
      r['a bought set is owned and worn'] = lab.owns(q.id) && lab.pickOf('wing') === q.ball
      r['a set cannot be bought twice'] = lab.paidFor(q.id) === false
      const bank = lab.mem.bank
      lab.paidFor('royal')
      r['the starter pack pays 3,000 stars and stops ads'] =
        lab.mem.bank === bank + 3000 && lab.mem.buys.calm === 1
      return r
    }),
  )
  say(
    await tab.evaluate(() => {
      const r = {}
      const m = lab.mem
      lose(150)
      const bank = m.bank
      const gain = lab.haul.gain
      document.getElementById('twice').click()
      r['an ad doubles the stars'] = gain > 0 && m.bank === bank + gain
      document.getElementById('twice').click()
      r['stars double only once'] = m.bank === bank + gain
      const runs = m.runs.length
      const count = m.stat.runs
      document.getElementById('more').click()
      r['one more chance brings the ball back with one heart'] = lab.state === 'play' && lab.G.safe === 1
      lab.G.top = -99999
      lab.G.score = 9999
      const best = m.swing
      while (lab.state === 'play') lab.tick(lab.STEP)
      r['an extra chance stays off the scores'] =
        m.runs.length === runs && m.swing === best && m.stat.runs === count
      r['only one extra chance a run'] = document.getElementById('more').hidden
      window.won = false
      lose(150)
      const before = m.bank
      document.getElementById('twice').click()
      r['a skipped ad pays nothing'] = m.bank === before && !lab.haul.twice
      return r
    }),
  )
  say(
    await tab.evaluate(() => {
      const r = {}
      const m = lab.mem
      const go = () => {
        shown.length = 0
        lose(60)
        document.getElementById('out').click()
        return shown.includes('pause')
      }
      m.swing = 5000
      m.buys.calm = 0
      m.ads.last = 0
      m.ads.born = 1e9
      r['no ad between runs on the first day'] = !go()
      m.ads.born = 0
      r['no ad in the first five minutes'] = !go()
      const now = Date.now
      Date.now = () => now() + 6 * 6e4
      m.ads.last = 0
      r['an ad may come after five minutes'] = go()
      r['the next ad waits another five minutes'] = !go()
      m.ads.last = 0
      m.swing = 1
      r['no ad after a new best'] = !go()
      m.swing = 5000
      m.ads.last = 0
      m.buys.calm = 1
      r['no ad between runs for buyers'] = !go()
      Date.now = now
      return r
    }),
  )
  say(
    await tab.evaluate(() => {
      const r = {}
      lab.reset()
      const g = lab.G
      lab.press(g.p)
      while (lab.state === 'play') lab.tick(lab.STEP)
      r['doing nothing scores next to nothing'] = g.score < 20
      return r
    }),
  )
  expect('no errors' + (errors.length ? ': ' + errors.join(' | ') : ''), !errors.length)
  await browser.close()
  console.log(failed ? failed + ' failed' : 'All passed')
  process.exit(failed ? 1 : 0)
}

main()
