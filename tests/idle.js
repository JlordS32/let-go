const open = require('./open')

const main = async () => {
  const { browser, tab } = await open(200, 435)
  const rows = await tab.evaluate(() => {
    window.bot = 1
    const g = lab.G
    lab.mem.stat.runs = 9
    return [0, 1000, 5000, 20000].map((height) => {
      const times = []
      for (let i = 0; i < 12; i++) {
        lab.reset()
        lab.press(g.p)
        g.top -= height * 10
        g.score = height
        while (lab.state === 'play' && g.time < 60) lab.tick(lab.STEP)
        times.push(g.time)
      }
      return { height, shortest: Math.min(...times).toFixed(1), longest: Math.max(...times).toFixed(1) }
    })
  })
  await browser.close()
  console.table(rows)
  if (rows.some((r) => r.longest > 18)) {
    console.log('Circling one star lasts too long')
    process.exitCode = 1
  }
}

main()
