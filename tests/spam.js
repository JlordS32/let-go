const open = require('./open')

const HABITS = [
  ['Very fast', 0.05, 0.05],
  ['Fast', 0.08, 0.08],
  ['Quick', 0.12, 0.1],
  ['Steady', 0.18, 0.12],
  ['Slow', 0.3, 0.15],
  ['Long holds', 0.5, 0.1],
]
const seconds = Number(process.argv[2]) || 16

const mash = async ([name, down, up]) => {
  const { browser, tab, errors } = await open(200, 435)
  const result = await tab.evaluate(
    ([down, up, ms]) => {
      window.bot = 1
      const g = lab.G
      const runs = []
      const from = performance.now()
      const jitter = () => 0.75 + Math.random() * 0.5
      while (performance.now() - from < ms) {
        lab.reset()
        lab.press(g.p)
        let held = true
        let wait = down
        while (lab.state === 'play' && g.time < 1800 && performance.now() - from < ms) {
          wait -= lab.STEP
          if (wait <= 0) {
            if (held) g.up()
            else g.down()
            held = !held
            wait = (held ? down : up) * jitter()
          }
          lab.tick(lab.STEP)
        }
        runs.push({ score: g.score, time: g.time })
      }
      runs.sort((a, b) => a.score - b.score)
      return {
        runs: runs.length,
        middle: runs[runs.length >> 1].score,
        best: runs.at(-1).score,
        seconds: Math.round(runs.reduce((a, r) => a + r.time, 0) / runs.length),
      }
    },
    [down, up, seconds * 1000],
  )
  await browser.close()
  return { habit: name, ...result, errors: errors.length }
}

Promise.all(HABITS.map(mash)).then((rows) => {
  console.table(rows)
  if (rows.some((r) => r.middle > 500)) {
    console.log('Tapping without timing gets too far')
    process.exitCode = 1
  }
})
