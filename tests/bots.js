const open = require('./open')

const PLAYERS = [
  ['Sharp', 0.05],
  ['Good', 0.1],
  ['New', 0.19],
]
const seconds = Number(process.argv[2]) || 40

const play = async ([name, miss]) => {
  const { browser, tab, errors } = await open(200, 435)
  await tab.evaluate((miss) => {
    window.bot = 1
    window.runs = []
    lab.mem.mute = true
    lab.mem.stat.runs = 9
    const g = lab.G
    const wobble = () =>
      Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()) * miss
    let wait = 0.1
    let plan = null
    let off = 0
    const begin = () => {
      lab.reset()
      lab.press(g.p)
    }
    begin()
    window.playFor = (ms) => {
      const from = performance.now()
      while (performance.now() - from < ms) {
        if (lab.state !== 'play') {
          runs.push({ score: g.score, time: g.time, stage: g.stage })
          begin()
        }
        wait -= lab.STEP
        if (g.hook) {
          const next = g.plan
          if (next && next.q !== plan) {
            plan = next.q
            off = wobble()
          }
          const onTime = next && next.q === plan && g.time >= next.t + off
          if (onTime || (g.hook.hold > 2.2 && g.p.vy < -330)) {
            g.up()
            wait = 0.14
            plan = null
          }
        } else if (wait <= (miss > 0.12 ? -0.08 : 0)) {
          g.down()
          if (!g.hook) wait = 0.03
        }
        lab.tick(lab.STEP)
      }
    }
  }, miss)
  for (let i = 0; i < seconds / 4; i++) await tab.evaluate(() => playFor(4000))
  const result = await tab.evaluate(() => {
    const sorted = runs.slice().sort((a, b) => a.score - b.score)
    const middle = sorted[sorted.length >> 1]
    return {
      runs: runs.length,
      middle: middle?.score,
      biome: middle && lab.worlds[middle.stage].name,
      best: sorted.at(-1)?.score,
      seconds: Math.round(runs.reduce((a, r) => a + r.time, 0) / runs.length),
    }
  })
  await browser.close()
  return { player: name, miss, ...result, errors: errors.length }
}

Promise.all(PLAYERS.map(play)).then((rows) => console.table(rows))
