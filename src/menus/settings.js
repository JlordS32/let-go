Object.assign(views, {
  set(box) {
    const flip = (name, on, f) => {
        const d = make('div', null, 'row'),
          w = make('span'),
          b = act(on() ? 'On' : 'Off', () => {
            f()
            save()
            b.textContent = on() ? 'On' : 'Off'
            b.setAttribute('aria-checked', on())
          })
        b.setAttribute('role', 'switch')
        b.setAttribute('aria-checked', on())
        b.setAttribute('aria-label', name)
        w.append(b)
        d.append(make('span', name), w)
        box.append(d)
      },
      t = mem.set
    flip(
      'Sound',
      () => !mem.mute,
      () => {
        mem.mute = !mem.mute
      },
    )
    flip(
      'Music',
      () => t.music,
      () => {
        t.music = !t.music
      },
    )
    flip(
      'Vibration',
      () => t.buzz,
      () => {
        t.buzz = !t.buzz
        buzz(30)
      },
    )
    flip(
      'Less shake and flash',
      () => calm,
      () => {
        calm = t.calm = !calm
      },
    )
    flip(
      'Best run ghost',
      () => t.ghost,
      () => {
        t.ghost = !t.ghost
        if (state === 'ready') reset()
      },
    )
    const d = make('div', null, 'row'),
      w = make('span'),
      n = make('span'),
      ms = () => {
        n.textContent = (t.lag > 0 ? '+' : '') + t.lag + ' ms'
      },
      step = (k) => {
        t.lag = clamp(t.lag + k, -100, 200)
        save()
        ms()
      },
      a = act('\u2212', () => step(-10), 'step'),
      b = act('+', () => step(10), 'step')
    a.setAttribute('aria-label', 'Timing earlier')
    b.setAttribute('aria-label', 'Timing later')
    ms()
    w.append(a, n, b)
    d.append(make('span', 'Timing'), w)
    box.append(d)
    const o = Math.round(mem.stat.off)
    box.append(
      make(
        'p',
        'Raise this if you are rated Late when you felt on time.' +
          (mem.stat.perfects > 9 && Math.abs(o) > 14
            ? ' You usually let go ' + Math.abs(o) + ' ms ' + (o < 0 ? 'early.' : 'late.')
            : ''),
      ),
    )
    const log = act('Copy problem report', async () => {
      const words = report()
      try {
        await navigator.clipboard.writeText(words)
        log.textContent = 'Copied'
      } catch {
        const t = make('textarea')
        t.value = words
        document.body.append(t)
        t.select()
        const ok = document.execCommand('copy')
        t.remove()
        log.textContent = ok ? 'Copied' : 'Could not copy'
      }
    })
    box.append(log)
    if (!paused) {
      let sure = false
      const z = act('Erase scores and unlocks', () => {
        if (!sure) {
          sure = true
          z.textContent = 'Tap again to erase everything'
          z.className = 'hot'
          return
        }
        const set = mem.set,
          mute = mem.mute,
          { buys, tried, ads } = mem
        mem = {
          set,
          mute,
          buys,
          tried,
          ads,
          kept: [],
          look: { wing: 'silk', trail: 'silk', aura: 'none', hat: 'none' },
          stat: { runs: 0, lanterns: 0, perfects: 0, blazes: 0, s: 0, days: 0, off: 0 },
          runs: [],
        }
        prep()
        mine = null
        save()
        home()
      })
      box.append(z)
    }
  },
})
