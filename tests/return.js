const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915)
  let failed = 0
  const say = (list) => {
    for (const [name, ok] of Object.entries(list)) {
      if (!ok) failed++
      console.log(ok ? 'ok  ' : 'FAIL', name)
    }
  }
  say(
    await tab.evaluate(() => {
      const r = {}
      window.bot = 1
      const m = lab.mem
      const end = () => {
        while (lab.state === 'play') lab.tick(lab.STEP)
      }
      m.far = 3
      m.menu = 2
      lab.showMenu()
      r['the menu can wear a reached biome'] = lab.G.stage === 2
      m.menu = 7
      lab.showMenu()
      r['the menu stays inside reached biomes'] = lab.G.stage === 3
      m.menu = 0
      m.from = 2
      const runs = m.runs.length
      const best = m.swing || 0
      lab.reset()
      lab.press(lab.G.p)
      const at = lab.worlds[2].at
      r['a run can start at a reached world'] = lab.G.stage === 2 && lab.G.score === at
      r['the water starts below the ball'] = lab.G.tide > lab.G.p.y + 200
      end()
      r['the run ends without a jump in score'] = lab.G.score >= at && lab.G.score < at + 200
      r['every run joins one list by how far it climbed'] =
        m.runs.length === runs + 1 && m.runs.every((q) => q.s < 1000 || q.w === undefined)
      lab.reset()
      lab.press(lab.G.p)
      lab.G.top = -at * 10 - 3000
      end()
      r['the best is the climb, not the starting height'] = m.swing >= Math.max(best, 300) && m.swing < at
      m.from = 9
      r['no start past the furthest world'] = lab.starts() === 3
      m.from = 0
      m.stat.runs = 5
      const kinds = new Set()
      const dares = new Set()
      for (let i = 0; i < 40; i++) {
        lab.reset()
        lab.press(lab.G.p)
        kinds.add(lab.G.pegs.find((q) => q.n === 3).kind)
        dares.add(lab.G.quest.k)
        lab.G.tide = lab.G.sea = -9999
        end()
      }
      r['the Beach opens differently each time'] = kinds.size > 3 && dares.size > 2
      m.gift = { last: 0, n: 0 }
      const bank = m.bank
      const first = lab.takeGift()
      r['the first daily gift pays stars'] = first.stars === 60 && m.bank === bank + 60
      r['one gift a day'] = lab.takeGift() === null && !lab.giftReady()
      m.gift.last--
      const box = m.chests
      lab.takeGift()
      r['the second day gives a chest'] = m.chests === box + 1
      m.day.list.forEach((q) => (q.p = q.n))
      const old = JSON.stringify(m.day.list.map((q) => q.k + q.n))
      lab.settle()
      const full = m.week.full
      lab.deal()
      r['three more challenges follow the first three'] =
        m.day.lap === 1 && m.day.list.every((q) => !q.done) && old.length > 0
      m.day.list.forEach((q) => (q.p = q.n))
      lab.settle()
      r['extra rounds do not count as extra days'] = m.week.full === full
      return r
    }),
  )
  if (errors.length) {
    failed++
    console.log('FAIL page errors', errors)
  }
  await browser.close()
  console.log(failed ? failed + ' failed' : 'All passed')
  process.exit(failed ? 1 : 0)
}

main()
