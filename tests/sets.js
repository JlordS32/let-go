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
      const won = lab.sets.filter((q) => !q.mythic)
      const prizes = lab.prizes().map((o) => o.q)
      r['every set can be won in the shop'] = lab.sets.every((q) =>
        lab.piecesOf(q).every((o) => prizes.includes(o.q) || (q.mythic && o.q.need[0] === 'with')),
      )
      m.own = [won[0].id]
      m.look.wing = won[0].id
      m.look.trail = 'silk'
      r['a ball alone is not a set'] = lab.pickOf('wing') === won[0].ball && !lab.setOn()
      m.own.push('t:' + won[0].id)
      m.look.trail = won[0].id
      r['two pieces switch the set on'] = lab.setOn() === won[0] && !lab.setFull()
      const rest = lab.piecesOf(won[0]).filter((q) => q.k !== 'wing' && q.k !== 'trail')
      r['a set has a third piece'] = rest.length === 1
      r['pieces mix auras, outlines and extras'] = ['aura', 'rim', 'hat'].every((k) =>
        lab.sets.some((q) => q[k]),
      )
      r['Mythic sets have four pieces'] = lab.sets.every((q) => lab.piecesOf(q).length === (q.mythic ? 4 : 3))
      lab.show('moth')
      const words = document.getElementById('inner').textContent
      r['the page names the set and counts its pieces'] = words.includes(won[0].name + ' set, 2 of 3')
      r['set balls carry a label'] = document.querySelectorAll('.grid em').length > 0
      lab.hide()
      m.own.push({ aura: 'a:', rim: 'r:', hat: 'h:' }[rest[0].k] + won[0].id)
      m.look[rest[0].k] = won[0].id
      r['all pieces switch on the comet'] = lab.setFull() === won[0]
      r['every card has a moving scene'] = Object.keys(lab.BUILD).every((k) => {
        const c = lab.reel(k)
        document.body.append(c)
        lab.playReels(0.7)
        const d = c.getContext('2d').getImageData(0, 0, 360, 240).data
        c.remove()
        const seen = new Set()
        for (let i = 0; i < d.length; i += 400) seen.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2])
        return seen.size > 5
      })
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
      const hurt = g.safe === 2
      lab.reset()
      lab.press(g.p)
      while (lab.state === 'play') lab.tick(lab.STEP)
      return {
        'the first splashes cost nothing': kept,
        'later ones cost a heart': hurt,
        'doing nothing scores next to nothing': g.score < 20,
      }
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
      r['a Mythic pull gives all four pieces'] =
        lab.pair(god.id).length === 4 && lab.pair(god.id).every(lab.open)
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
  say(
    await tab.evaluate(() => {
      const r = {}
      const m = lab.mem
      lab.hide()
      lab.reset()
      lab.press(lab.G.p)
      m.runs = []
      const runs = m.stat.runs
      const g = lab.G
      g.score = g.begin + 640
      g.quest = { k: 'perf', n: 7, v: 3, done: 0, pop: 0 }
      window.bot = 0
      document.getElementById('hold').click()
      const box = document.getElementById('inner')
      r['pause shows the challenge of this run'] =
        box.textContent.includes('3/7') && /7/.test(box.querySelector('.dare span').textContent)
      const by = (t) => [...box.querySelectorAll('button')].find((e) => e.textContent.includes(t))
      by('End run').click()
      r['ending a run keeps its score'] =
        lab.state === 'dead' && m.runs[0]?.s === 640 && m.stat.runs === runs + 1
      lab.reset()
      lab.show('set')
      const sound = by('Sound')
      const was = m.mute
      sound.click()
      r['a tile turns sound on and off'] =
        m.mute === !was && sound.getAttribute('aria-checked') === String(!m.mute)
      m.mute = true
      by('Erase my game').click()
      r['erasing asks first'] = m.runs.length === 1 && !!by('Keep them')
      by('Keep them').click()
      r['keeping goes back'] = !!by('Erase my game') && lab.mem.runs.length === 1
      by('Erase my game').click()
      by('Erase').click()
      r['erasing clears the scores'] = !JSON.parse(localStorage.getItem('let-go')).runs?.length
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
