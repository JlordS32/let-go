const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(384, 853)
  let failed = 0
  const say = (list) => {
    for (const [name, ok, note = ''] of list) {
      if (!ok) failed++
      console.log(ok ? 'ok  ' : 'FAIL', name, note)
    }
  }
  say(
    await tab.evaluate(() => {
      const r = [],
        m = lab.meter,
        feed = (gap, work, n = 90) => {
          window.bot = 0
          m.rest = 0
          for (let i = 0; i < n; i++) {
            m.rest = 0
            lab.gauge(gap, work)
          }
          window.bot = 1
        },
        fresh = (res) => {
          lab.res = res
          m.trial = null
          m.stuck = false
          m.gaps.length = m.work.length = 0
          feed(0.02, 1, 1)
          m.gaps.length = m.work.length = 0
        }
      window.bot = 1
      lab.reset()
      fresh(2)
      feed(0.0208, 3)
      r.push(['a 48 Hz screen keeps its sharpness', lab.res === 2])
      feed(0.035, 3)
      r.push(['a struggling phone drops one step', lab.res === 1.5])
      feed(0.034, 3)
      r.push(['a drop that did not help is undone', lab.res === 2 && m.stuck])
      fresh(2)
      feed(0.035, 3)
      feed(0.017, 3)
      r.push(['a drop that helped stays', lab.res === 1.5 && lab.mem.set.res === 1.5])
      feed(0.05, 3)
      r.push(['it never goes below 1.5', lab.res === 1.5])
      fresh(2)
      feed(0.04, 38)
      r.push(['busy code is not blamed on sharpness', lab.res === 2])
      fresh(2)
      m.rest = 2.5
      window.bot = 0
      for (let i = 0; i < 40; i++) lab.gauge(0.05, 3)
      window.bot = 1
      r.push(['the first seconds are not judged', lab.res === 2])
      return r
    }),
  )
  say(
    await tab.evaluate(async () => {
      const g = lab.G,
        r = [],
        P = CanvasRenderingContext2D.prototype,
        kinds = ['fill', 'stroke', 'clip', 'fillText', 'createRadialGradient'],
        keep = {}
      let n = {},
        area = 0
      for (const k of [...kinds, 'drawImage']) {
        keep[k] = P[k]
        P[k] = function (...a) {
          n[k] = (n[k] || 0) + 1
          if (k === 'drawImage' && a.length > 3) {
            const t = this.getTransform(),
              s = a.length > 5 ? a.slice(7) : a.slice(3)
            area += Math.abs((t.a * t.d - t.b * t.c) * s[0] * s[1])
          }
          return keep[k].apply(this, a)
        }
      }
      lab.mem.mute = true
      lab.mem.stat.runs = 9
      lab.mem.far = 20
      lab.res = 2
      const full = 384 * 853
      for (const from of [0, 5, 9, 14, 19]) {
        lab.mem.from = from
        lab.reset()
        lab.press(g.p)
        let wait = 0
        const go = (k) => {
          for (let i = 0; i < k; i++) {
            g.safe = 3
            if (g.hook) {
              if (g.plan && g.time >= g.plan.t + 0.03) {
                g.up()
                wait = 0.14
              }
            } else if ((wait -= lab.STEP) <= 0) {
              g.down()
              if (!g.hook) wait = 0.03
            }
            lab.tick(lab.STEP)
          }
        }
        go(600)
        for (let i = 0; i < 160; i++) lab.scene()
        const work = [],
          paths = [],
          fill = []
        for (let i = 0; i < 40; i++) {
          go(8)
          n = {}
          area = 0
          const t = performance.now()
          lab.scene()
          work.push(performance.now() - t)
          paths.push((n.fill || 0) + (n.stroke || 0) + (n.clip || 0))
          fill.push(area / full / Math.min(2, devicePixelRatio) ** 2)
        }
        const mid = (l) => l.sort((a, b) => a - b)[l.length >> 1],
          a = mid(work),
          b = mid(paths),
          c = mid(fill),
          name = lab.worlds[from].name
        r.push([name + ': code under 5 ms a frame', a < 5, a.toFixed(1)])
        r.push([name + ': under 420 shapes a frame', b < 420, String(b)])
        r.push([name + ': pictures cover the screen under 3 times', c < 3, c.toFixed(2)])
      }
      for (const k in keep) P[k] = keep[k]
      return r
    }),
  )
  console.log(errors.length ? 'FAIL ' + errors.join() : 'ok   no errors')
  await browser.close()
  process.exit(failed + errors.length ? 1 : 0)
}

main()
