const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(200, 435)
  const cdp = await tab.context().newCDPSession(tab)
  const heap = async () => {
    await cdp.send('HeapProfiler.collectGarbage')
    return (await cdp.send('Runtime.getHeapUsage')).usedSize / 1e6
  }
  await tab.evaluate(() => {
    window.bot = 1
    const g = lab.G,
      m = lab.mem
    m.mute = true
    m.set.music = false
    m.far = 20
    let wait = 0,
      k = 0
    window.hours = 0
    window.runs = 0
    window.live = (ms) => {
      const from = performance.now()
      while (performance.now() - from < ms) {
        if (lab.state !== 'play') {
          m.from = k++ % 21
          lab.reset()
          lab.press(g.p)
          window.runs++
        }
        for (let i = 0; i < 240; i++) {
          if (g.hook) {
            if (g.plan && g.time >= g.plan.t + (Math.random() - 0.5) * 0.12) {
              g.up()
              wait = 0.14
            } else if (g.hook.hold > 3) g.up()
          } else if ((wait -= lab.STEP) <= 0) {
            g.down()
            if (!g.hook) wait = 0.03
          }
          lab.tick(lab.STEP)
        }
        window.hours += (240 * lab.STEP) / 3600
        lab.scene()
      }
    }
  })
  await tab.evaluate(() => live(12000))
  const first = await heap()
  for (let i = 0; i < 4; i++) await tab.evaluate(() => live(9000))
  const last = await heap()
  const end = await tab.evaluate(() => ({
    hours: window.hours,
    runs: window.runs,
    size: localStorage.getItem('let-go').length / 1000,
    list: lab.mem.runs.length,
  }))
  let failed = 0
  for (const [name, ok, note] of [
    ['hours of play in one sitting', end.hours > 1, end.hours.toFixed(1) + ' hours, ' + end.runs + ' runs'],
    ['memory stays level', last < first + 12, first.toFixed(1) + ' to ' + last.toFixed(1) + ' MB'],
    ['the save stays small', end.size < 200, end.size.toFixed(0) + ' KB'],
    ['the list of runs is trimmed', end.list <= 60, String(end.list)],
    ['no errors', !errors.length, errors.join()],
  ]) {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name, note)
  }
  await browser.close()
  process.exit(failed ? 1 : 0)
}

main()
