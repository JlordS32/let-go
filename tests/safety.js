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
  const again = async (first, second) => {
    await tab.evaluate(
      ([a, b]) => {
        window.save = null
        lab.mem.mute = true
        const put = Storage.prototype.setItem
        for (const [k, v] of [
          ['let-go', a],
          ['let-go-2', b],
        ])
          if (v === null) localStorage.removeItem(k)
          else put.call(localStorage, k, v)
        Storage.prototype.setItem = () => {}
      },
      [first, second],
    )
    await tab.reload()
    await tab.waitForTimeout(400)
  }
  say(
    await tab.evaluate(() => {
      const r = {}
      const throws = (f) => {
        try {
          f()
          return false
        } catch {
          return true
        }
      }
      lab.mem.bank = 1234
      lab.save()
      r['every save has a second copy'] = localStorage.getItem('let-go') === localStorage.getItem('let-go-2')
      r['only known events can be logged'] = throws(() => lab.track('made.up'))
      for (let i = 0; i < 500; i++) lab.track('app.show')
      r['the log keeps the newest 200 events'] = lab.diary.length === 200
      lab.track('shop.pull', { id: 'fox' })
      r['the report shows the event and its details'] = lab.report().includes('shop.pull id=fox')
      r['the report names the version'] = /^Let Go \d+\.\d+/.test(lab.report())
      const fixed = lab.repair({
        bank: 'lots',
        far: 4,
        own: {},
        look: 7,
        stat: { runs: 3, perfects: null },
        runs: [{ s: 5, t: 1, g: 'A' }, null, { s: 'x' }],
        buys: { sets: 'all' },
      })
      r['damaged parts are dropped'] =
        !('bank' in fixed) && !('own' in fixed) && !('look' in fixed) && !('perfects' in fixed.stat)
      r['healthy parts stay'] = fixed.far === 4 && fixed.stat.runs === 3 && fixed.runs.length === 1
      r['bought sets become a list'] = Array.isArray(fixed.buys.sets)
      return r
    }),
  )
  const good = JSON.stringify({ bank: 777, far: 2, stat: { runs: 4 }, runs: [] })
  await again('{"bank":77', good)
  say({ 'a broken save comes back from the copy': await tab.evaluate(() => lab.mem.bank === 777) })
  await again(null, good)
  say({ 'a missing save comes back from the copy': await tab.evaluate(() => lab.mem.bank === 777) })
  await again('nonsense', '[1]')
  say({ 'two broken saves still start a game': await tab.evaluate(() => lab.state !== undefined) })
  const back = await tab.evaluate(async () => {
    lab.mem.mute = true
    lab.reset()
    lab.press(lab.G.p)
    const was = lab.state
    let left = 5
    const step = lab.G.step
    lab.G.step = function (...a) {
      if (left-- > 0) throw new Error('planted')
      return step.apply(this, a)
    }
    const quiet = console.error
    console.error = () => {}
    await new Promise((f) => setTimeout(f, 1500))
    console.error = quiet
    lab.G.step = step
    const list = lab.diary.map((q) => q.type)
    return {
      'a run was going': was === 'play',
      'errors are written down': list.includes('error') && lab.report().includes('planted'),
      'three errors in a row lead back to the menu': list.includes('recover') && lab.state !== 'play',
    }
  })
  say(back)
  say(
    await tab.evaluate(() => {
      lab.reset()
      lab.press(lab.G.p)
      return { 'the next run works': lab.state === 'play' }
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
