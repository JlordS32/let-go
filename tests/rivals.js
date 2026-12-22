const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915)
  const result = await tab.evaluate(() => {
    window.bot = 1
    const r = {},
      m = lab.mem,
      g = lab.G,
      L = lab.RIVALS
    m.set.music = false
    m.mute = true
    r['every rival has a ball and a name'] = L.every((q) => q.q && q.name)
    r['each rival is higher than the last'] = L.every((q, i) => !i || q.at > L[i - 1].at)
    r['the last rival is past the last biome'] = L.at(-1).at > lab.worlds.at(-1).at
    const begin = (runs) => {
      m.stat.runs = runs
      lab.reset()
      lab.press(g.p)
    }
    const climb = (n) => {
      g.top = -(g.begin + n) * 10
      g.p.y = g.top
      g.p.vy = -200
      g.hook = null
      lab.tick(lab.STEP)
      lab.tick(lab.STEP)
    }
    m.rival = 0
    begin(9)
    const paid = g.paid
    climb(L[0].at - 5)
    r['no reward before the line'] = m.rival === 0 && g.wins.length === 0
    climb(L[0].at + 1)
    r['passing a rival counts once and pays'] =
      m.rival === 1 && g.wins.length === 1 && g.paid - paid >= L[0].pay
    lab.tick(lab.STEP)
    r['the next rival steps up'] = lab.faced() === L[1] && m.rival === 1
    lab.die()
    r['the win is kept after the run'] = JSON.parse(localStorage.getItem('let-go')).rival === 1
    lab.reset()
    lab.show('runs')
    const rows = [...document.querySelectorAll('.race li')]
    r['the ladder shows every rival and you'] = rows.length === L.length + 1
    r['you stand above the ones you beat'] = rows.findIndex((q) => q.className === 'new') === L.length - 1
    lab.hide()
    m.rival = L.length
    begin(9)
    climb(300)
    r['nobody is left after the last one'] = !lab.faced()
    m.rival = 0
    const lift = (runs, wait) => {
      begin(runs)
      let n = 0
      while (!g.plan && n++ < 1500) lab.tick(lab.STEP)
      while (g.time < g.plan.t) lab.tick(lab.STEP)
      const at = g.time + wait
      while (g.time < at) lab.tick(lab.STEP)
      g.up()
      const c = g.comet
      lab.die()
      return c
    }
    r['a perfect first release lifts off'] = lift(9, 0) > 0
    r['a badly timed one does not'] = lift(9, 0.3) <= 0
    r['new players get no lift-off'] = lift(1, 0) <= 0
    let near = 0
    for (let i = 0; i < 40; i++) {
      m.far = 20
      m.from = 1 + (i % 19)
      begin(9)
      for (const s of g.things.filter((q) => q.k === 'spike'))
        for (const p of g.pegs.filter((q) => !q.way && Math.abs(q.by - s.by) < 200))
          if (lab.crowds(s.s, s.mx, s.by, p)) near++
    }
    r['spikes keep clear of the stars'] = near === 0
    return r
  })
  let failed = 0
  for (const [name, ok] of Object.entries(result)) {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name)
  }
  console.log(errors.length ? 'FAIL ' + errors.join() : 'ok   no errors')
  await browser.close()
  process.exit(failed + errors.length ? 1 : 0)
}

main()
