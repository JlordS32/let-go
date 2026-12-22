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
  await tab.mouse.click(5, 5)
  await tab.waitForTimeout(300)
  say(
    await tab.evaluate(async () => {
      const r = {}
      const m = lab.mem
      const twice = (l) => new Set(l).size < l.length
      r['no two balls share an id'] = !twice(lab.wings.map((q) => q.id))
      r['no two trails share an id'] = !twice(lab.trails.map((q) => q.id))
      const won = lab.sets.filter((q) => q.won)
      r['some sets are won in the shop'] = won.length >= 3 && won.every((q) => lab.wings.includes(q.ball))
      m.own = [won[0].id]
      m.look.wing = won[0].id
      m.look.trail = 'silk'
      r['a ball alone is not a set'] = lab.pickOf('wing') === won[0].ball && !lab.setOn()
      m.own.push('t:' + won[0].id)
      m.look.trail = won[0].id
      r['ball and trail together are a set'] = lab.setOn() === won[0]
      lab.show('moth')
      const words = document.getElementById('inner').textContent
      r['the page names the set and counts its pieces'] = words.includes(won[0].name + ' set, 2 of 2')
      r['set balls carry a label'] = document.querySelectorAll('.grid em').length > 0
      lab.hide()
      const base = new Set(['mallet', 'bell'])
      r['every sound has a recipe'] = lab.voices.every((q) =>
        [q.lead, q.shine].every((k) => base.has(k) || lab.VOICES[k]),
      )
      r['marimba stays the first sound'] = lab.pickOf('voice').id === 'marimba'
      lab.voices.forEach(lab.tuneUp)
      const until = performance.now() + 20000
      const done = () => Object.keys(lab.VOICES).every((k) => lab.kit[k])
      while (!done() && performance.now() < until) await new Promise((f) => setTimeout(f, 100))
      r['every sound is made'] = done()
      const loud = (b) => {
        const a = b.getChannelData(0)
        let top = 0
        for (const v of a) {
          if (!Number.isFinite(v)) return false
          top = Math.max(top, Math.abs(v))
        }
        return top > 0.9 && top <= 1.001
      }
      r['every sound is clean and equally loud'] =
        done() && Object.keys(lab.VOICES).every((k) => loud(lab.kit[k]))
      return r
    }),
  )
  say(
    await tab.evaluate(() => {
      window.bot = 1
      lab.mem.stat.runs = 0
      lab.reset()
      lab.press(lab.G.p)
      const g = lab.G
      g.hook = null
      g.p.y = g.sea + 80
      lab.tick(lab.STEP)
      const kept = g.safe === 3 && lab.state === 'play'
      lab.mem.stat.runs = 9
      g.hook = null
      g.p.y = g.sea + 80
      lab.tick(lab.STEP)
      return { 'the first splashes cost nothing': kept, 'later ones cost a heart': g.safe === 2 }
    }),
  )
  say(
    await tab.evaluate(() => {
      const r = {}
      const m = lab.mem
      const gods = lab.sets.filter((q) => q.mythic)
      r['there are three Mythic sets'] = gods.length === 3 && gods.every((q) => q.ball.rare === 4)
      r['the odds add up to 100'] = Math.abs(lab.RARE.reduce((a, q) => a + q.odds, 0) - 100) < 1e-9
      const real = Math.random
      let given = 0
      for (let i = 0; i < 1000; i++) {
        let first = true
        Math.random = () => {
          if (!first) return real()
          first = false
          return i / 1000
        }
        m.pity = { e: 0, l: 0 }
        if (lab.draw1('ball').q.rare === 4) given++
      }
      Math.random = real
      r['one pull in 1,000 is Mythic'] = given === 1
      m.own = []
      const o = lab.draw1('style', 4)
      const god = lab.sets.find((q) => q.id === o.q.set)
      r['a Mythic pull gives the ball and the trail'] = lab.open(god.ball) && lab.open(god.trail)
      m.boxes = []
      m.chests = 6
      r['old chests get a rarity'] = lab.boxes().length === 6 && m.boxes.every((q) => q >= 0 && q < 5)
      m.chests = 2
      m.boxes = [4, 0]
      lab.unbox()
      const got = lab.roll.got
      r['a Mythic chest always holds a Mythic set'] = got.some((q) => q.tier === 4 && q.q.rare === 4)
      r['the best chest opens last'] = got.at(-1).tier === 4 && m.chests === 0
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
