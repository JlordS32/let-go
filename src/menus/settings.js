const GLYPH = {
  sound:
    '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16.500 8.500a5 5 0 010 7M19 5.500a9 9 0 010 13" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>',
  music:
    '<path d="M9 5l11-2.500V16a3 3 0 11-2.400-2.900V7L11.400 8.500V18.500A3 3 0 119 15.600z" stroke="#fff" stroke-linejoin="round"/>',
  buzz: '<rect x="7.500" y="3" width="9" height="18" rx="2.500"/><path d="M3.500 8v8M20.500 8v8" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>',
  shake:
    '<path d="M13.500 1.500L5 13.500h6L9.500 22.500 19 9.500h-6z" stroke="#fff" stroke-linejoin="round"/>',
  ghost:
    '<path fill-rule="evenodd" d="M4.500 21V11a7.500 7.500 0 0115 0v10l-2.500-2-2.500 2-2.500-2-2.500 2-2.500-2zM9.500 9a1.500 2 0 100 4 1.500 2 0 000-4zM14.500 9a1.500 2 0 100 4 1.500 2 0 000-4z"/>',
  note: '<path fill-rule="evenodd" d="M8 2h8a1 1 0 011 1v1h2a1.500 1.500 0 011.500 1.500v15A1.500 1.500 0 0119 22H5a1.500 1.500 0 01-1.500-1.500v-15A1.500 1.500 0 015 4h2V3a1 1 0 011-1zM8 9.500v2h8v-2zm0 4.500v2h5v-2z"/>',
  time: '<path fill-rule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.400 4.500h2.800v5l3.400 3.300-2 2-4.200-4.200z"/>',
  play: '<path d="M7 4.500v15l12.500-7.500z" stroke="#1c2060" stroke-width="2.500" stroke-linejoin="round"/>',
  again:
    '<path d="M19.500 12A7.500 7.500 0 1112 4.500h3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M14 .8v7.400L19 4.500z" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>',
  gear: '<path d="M10.300 2h3.400l.5 2.600 1.900.8 2.200-1.500 2.400 2.400-1.500 2.200.8 1.900 2.600.5v3.400l-2.600.5-.8 1.900 1.500 2.200-2.400 2.400-2.200-1.500-1.900.8-.5 2.600h-3.400l-.5-2.600-1.900-.8-2.200 1.500-2.400-2.400 1.500-2.200-.8-1.900L2 13.700v-3.400l2.200-.5.8-1.900-1.500-2.200 2.400-2.400 2.200 1.500 1.900-.8zM12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z" fill-rule="evenodd"/>',
  flag: '<path d="M5 2.500v19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M7 4h12.500l-3 4.500 3 4.500H7z" stroke="#fff" stroke-linejoin="round"/>',
}

const glyph = (k) => {
  const i = make('i', null, 'glyph')
  i.innerHTML = '<svg viewBox="0 0 24 24">' + GLYPH[k] + '</svg>'
  return i
}

const eraseAll = () => {
  const { set, mute, buys, tried, ads } = mem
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
}

Object.assign(views, {
  set(box) {
    const t = mem.set,
      board = make('div', null, 'tiles'),
      tile9 = (k, name, c, on, f) => {
        const b = act(null, () => {
          f()
          save()
          b.setAttribute('aria-checked', on())
          if (on()) tone(660, 880, 0.09, 'triangle', 0.12)
          else tone(440, 330, 0.09, 'triangle', 0.1)
        })
        b.style.setProperty('--c', c)
        b.setAttribute('role', 'switch')
        b.setAttribute('aria-checked', on())
        b.append(glyph(k), make('b', name))
        board.append(b)
      }
    tile9(
      'sound',
      'Sound',
      '#3b7bff',
      () => !mem.mute,
      () => (mem.mute = !mem.mute),
    )
    tile9(
      'music',
      'Music',
      '#a85cff',
      () => t.music,
      () => (t.music = !t.music),
    )
    tile9(
      'buzz',
      'Vibration',
      '#ff5f9f',
      () => t.buzz,
      () => {
        t.buzz = !t.buzz
        buzz(30)
      },
    )
    tile9(
      'shake',
      'Flashes',
      '#ff8a2e',
      () => !calm,
      () => (calm = t.calm = !calm),
    )
    tile9(
      'ghost',
      'Best ghost',
      '#1fb87a',
      () => t.ghost,
      () => {
        t.ghost = !t.ghost
        if (state === 'ready') reset()
      },
    )
    const log = act(null, async () => {
        const words = report(),
          label = log.lastChild
        try {
          await navigator.clipboard.writeText(words)
          label.textContent = 'Copied'
        } catch {
          const t = make('textarea')
          t.value = words
          document.body.append(t)
          t.select()
          const ok = document.execCommand('copy')
          t.remove()
          label.textContent = ok ? 'Copied' : 'Failed'
        }
      }),
      lag = make('div', null, 'lag'),
      dial = make('div', null, 'dial'),
      n = make('b'),
      pin = make('i'),
      ms = () => {
        n.textContent = (t.lag > 0 ? '+' : '') + t.lag + ' ms'
        pin.style.left = ((t.lag + 100) / 300) * 100 + '%'
      },
      step = (k) => {
        t.lag = clamp(t.lag + k, -100, 200)
        save()
        ms()
        tone(520, 560, 0.05, 'triangle', 0.08)
      },
      a = act('\u2212', () => step(-10)),
      z = act('+', () => step(10)),
      off = Math.round(mem.stat.off)
    log.className = 'plain'
    log.append(glyph('note'), make('b', 'Copy report'))
    board.append(log)
    a.setAttribute('aria-label', 'Timing earlier')
    z.setAttribute('aria-label', 'Timing later')
    dial.append(pin)
    ms()
    lag.append(glyph('time'), make('span', 'Timing'), n, a, dial, z)
    box.append(board, lag)
    box.append(
      make(
        'p',
        mem.stat.perfects > 9 && Math.abs(off) > 14
          ? 'You let go ' + Math.abs(off) + ' ms ' + (off < 0 ? 'early.' : 'late.')
          : 'Often rated Late? Tap +',
        'tip',
      ),
    )
    if (!paused) {
      const end = make('div', null, 'end'),
        ask = act('Erase my game', () => {
          end.textContent = ''
          end.append(
            make('b', 'Erase scores and looks?'),
            act('Keep them', () => show('set'), 'keep'),
            act('Erase', eraseAll, 'gone'),
          )
        })
      end.append(ask)
      box.append(end)
    }
  },
})
