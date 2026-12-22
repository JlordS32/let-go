const open = require('./open')

const seconds = Number(process.argv[2]) || 40

const mash = async (seed) => {
  const { browser, tab, errors } = await open(384, 853)
  await tab.evaluate((far) => {
    const m = lab.mem
    m.mute = true
    m.far = far
    m.bank = 3000
    m.chests = 3
    m.boxes = [0, 2, 4]
    m.stat.runs = far
    lab.reset()
  }, seed * 6)
  let n = seed * 7919 + 1
  const any = (k) => (n = (n * 16807) % 2147483647) % k
  const until = Date.now() + seconds * 1000
  const seen = new Set()
  let taps = 0
  while (Date.now() < until) {
    const roll = any(10)
    if (roll < 5) {
      await tab.mouse.move(any(384), any(853))
      await tab.mouse.down()
      await tab.waitForTimeout(any(300))
      await tab.mouse.up()
    } else if (roll < 9)
      await tab.evaluate((k) => {
        const l = [...document.querySelectorAll('button,input')].filter((q) => q.offsetParent && !q.disabled)
        l[k % l.length]?.click()
      }, any(9973))
    else await tab.keyboard.press(['Escape', 'Space', 'KeyM', 'KeyP', 'Digit1'][any(5)])
    taps++
    seen.add(await tab.evaluate(() => lab.state + ' ' + (document.getElementById('head').textContent || '-')))
  }
  const end = await tab.evaluate(async () => {
    const at = () => performance.now()
    const from = at()
    let frames = 0
    await new Promise((k) => {
      const f = () => (++frames, at() - from > 1000 ? k() : requestAnimationFrame(f))
      f()
    })
    const saved = JSON.parse(localStorage.getItem('let-go') || '{}')
    const words = lab.report()
    return {
      frames,
      saved: !!saved.stat && Number.isFinite(saved.bank) && saved.bank >= 0,
      faults: words.split('\n').filter((q) => / (error|recover|chore\.fail|save\.fail) /.test(q)),
    }
  })
  await browser.close()
  return { seed, taps, places: seen.size, ...end, errors }
}

const main = async () => {
  const list = await Promise.all([0, 1, 2].map(mash))
  let failed = 0
  for (const q of list) {
    const ok = !q.errors.length && !q.faults.length && q.frames > 5 && q.saved
    if (!ok) failed++
    console.log(
      ok ? 'ok  ' : 'FAIL',
      q.taps + ' random taps, ' + q.places + ' places',
      q.frames + ' frames a second',
    )
    for (const e of [...q.errors, ...q.faults].slice(0, 5)) console.log('    ', e)
  }
  process.exit(failed ? 1 : 0)
}

main()
