const open = require('./open')

const main = async () => {
  const { browser, tab } = await open(200, 435)
  await tab.evaluate(() => {
    window.bot = 1
    window.gates = [0]
    const g = lab.G
    const last = lab.worlds.length - 1
    let wait = 0.1
    let plan = null
    let off = 0
    lab.reset()
    lab.press(g.p)
    window.climbFor = (ms) => {
      const from = performance.now()
      while (performance.now() - from < ms && g.stage < last) {
        g.safe = 3
        if (g.sea < g.p.y + 150 && g.ice <= 0) g.tide += 300
        if (g.stage >= gates.length) gates.push(Math.round(g.time))
        wait -= lab.STEP
        if (g.hook) {
          const next = g.plan
          if (next && next.q !== plan) {
            plan = next.q
            off = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()) * 0.05
          }
          const onTime = next && next.q === plan && g.time >= next.t + off
          if (onTime || (g.hook.hold > 2.2 && g.p.vy < -330)) {
            g.up()
            wait = 0.14
            plan = null
          }
        } else if (wait <= 0) {
          g.down()
          if (!g.hook) wait = 0.03
        }
        lab.tick(lab.STEP)
      }
      return g.stage === last
    }
  })
  for (let i = 0; i < 25; i++) if (await tab.evaluate(() => climbFor(4000))) break
  const { minutes, score, gates } = await tab.evaluate(() => ({
    minutes: +(lab.G.time / 60).toFixed(1),
    score: lab.G.score,
    gates: window.gates,
  }))
  console.log('Reached', score, 'in', minutes, 'minutes')
  console.log(
    'Seconds in each biome:',
    gates
      .slice(1)
      .map((t, i) => t - gates[i])
      .join(' '),
  )
  await browser.close()
}

main()
