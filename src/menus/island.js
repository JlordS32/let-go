let held = -1,
  dragging = false,
  plot = 'own',
  retell = null,
  turnTo = null,
  field = { x: 0, y: 0, k: 1 }

const decorChip = (q, dim) => {
  const c = document.createElement('canvas')
  c.width = c.height = 160
  onto(c.getContext('2d'), () => {
    x.translate(80, 126)
    const k =
      q.at?.[1] === -1.02
        ? 0.42
        : q.cost > 1300 || q.name === 'Moon rocket'
          ? 1.02
          : q.name === 'Palm tree'
            ? 1.15
            : 1.4
    x.scale(k, k)
    x.lineCap = x.lineJoin = 'round'
    if (dim) x.globalAlpha = 0.28
    q.draw()
  })
  return c
}

const newborn = { from: 0, t: 0, on: false }

const landed = () => {
  thud(1.3, 0.5)
  climb5(5, 6, 0.18)
  buzz([30, 20, 50])
}

const keeps = () => Math.min(mem.far || 0, keepsakes.length - 1)

const arrive = (d) => {
  const I = isle(),
    far = keeps()
  if (far > I.seen) {
    Object.assign(newborn, { from: I.seen, t: -0.5, on: true })
    I.seen = far
    save()
  }
  if (!newborn.on) return null
  const was = newborn.t,
    n = far - newborn.from
  newborn.t += d
  for (let i = 0; i < n; i++) if (was < i * 0.5 + 0.7 && newborn.t >= i * 0.5 + 0.7) landed()
  if (newborn.t > n * 0.5 + 1.2) newborn.on = false
  return newborn
}

const plant = (cw, vh, ch, d) => {
  x.fillStyle = '#3f8dff'
  x.fillRect(0, 0, cw, ch)
  x.save()
  x.scale(cw / W, cw / W)
  x.globalAlpha = 0.6
  for (let i = 0; i < 5; i++) {
    const u = ((idle * (8 + i * 3) + i * 170) % 800) - 100,
      v = 170 + ((i * 83) % 260)
    puff('#ffffff', [u - 26, v, 20], [u, v - 12, 28], [u + 30, v, 20])
  }
  x.restore()
  field = { x: cw / 2, y: vh * 0.66, k: Math.min((cw * 0.94) / (land() * 2 + 40), (vh * 0.62) / 300) }
  sea(x, field.y - 26 * field.k, -20, cw + 40, ch + 400, 0, idle, 0.8, worlds[0])
  x.save()
  x.translate(field.x, field.y)
  x.scale(field.k, field.k)
  isleDraw({ held, born: arrive(d) })
  x.restore()
}

Object.assign(views, {
  isle(box) {
    const I = isle(),
      scene = make('div'),
      c = make('canvas'),
      tray = make('div', null, 'tray'),
      tip = make('p', '', 'luck'),
      wide = act('', () => {}, 'wide')
    scene.id = 'scene'
    c.id = 'show'
    c.style.cursor = 'pointer'
    c.style.touchAction = 'none'
    held = -1
    folk = []
    scene.append(c)
    const advise = () => {
      const p = I.put[held],
        q = p && decor.find((e) => e.id === p.k)
      wide.hidden = !q
      wide.textContent = q ? 'Put ' + q.name.toLowerCase() + ' away' : ''
      tip.textContent = q
        ? 'Drag it where you want it.'
        : plot === 'own'
          ? 'Tap one to add it. Tap a ball to say hi.'
          : 'Each biome you reach leaves something here.'
    }
    wide.onclick = () => {
      if (held < 0) return
      I.put.splice(held, 1)
      held = -1
      save()
      tone(392, 392, 0.12, 'triangle', 0.1)
      show('isle')
    }
    const spotAt = (e) => {
      const r = c.getBoundingClientRect(),
        u = ((e.clientX - r.left) * c.clientWidth) / r.width,
        v = ((e.clientY - r.top) * c.clientHeight) / r.height
      return [(u - field.x) / field.k, (v - field.y) / field.k]
    }
    c.addEventListener('pointerdown', (e) => {
      wake()
      const [a, b] = spotAt(e)
      let near = null,
        m = 40
      for (const f of folk) {
        const [px, py] = spot(f.u, f.v),
          d = Math.hypot(px - a, py - 20 - b)
        if (d < m) {
          m = d
          near = f
        }
      }
      let i = -1,
        n = 46
      I.put.forEach((p, j) => {
        const [px, py] = spot(p.u, p.v),
          d = Math.hypot(px - a, (py - 22 - b) * 0.8)
        if (d < n) {
          n = d
          i = j
        }
      })
      if (held < 0 && near && m <= n) return cheerUp(near)
      if (i !== held) {
        held = i
        if (i >= 0) tone(523, 523, 0.12, 'triangle', 0.12)
        advise()
      }
      dragging = held >= 0
      if (dragging)
        try {
          c.setPointerCapture(e.pointerId)
        } catch {}
    })
    c.addEventListener('pointermove', (e) => {
      if (!dragging || held < 0) return
      const [a, b] = spotAt(e),
        r = land(),
        p = ashore(a / (r * 0.92), (b + 14) / (r * 0.3))
      I.put[held].u = +p[0].toFixed(3)
      I.put[held].v = +p[1].toFixed(3)
    })
    for (const k of ['pointerup', 'pointercancel'])
      c.addEventListener(k, () => {
        if (!dragging) return
        dragging = false
        save()
        chime(step5(4), 0.3)
        buzz(8)
      })
    const list = plot === 'own' ? decor : keepsakes,
      pg = pager(
        list,
        8,
        (q) => {
          const b = make('button')
          if (plot === 'own') {
            const got = I.own[q.id] || 0,
              spare = got - I.put.filter((p) => p.k === q.id).length
            b.append(decorChip(q))
            const s = make('small')
            if (spare > 0) s.textContent = 'Place'
            else s.innerHTML = COIN + q.cost
            b.append(s)
            b.className = 'plot' + (spare > 0 || mem.bank >= q.cost ? '' : ' poor')
            b.setAttribute('aria-label', q.name + (spare > 0 ? ', place' : ', ' + q.cost + ' stars'))
          } else {
            const i = keepsakes.indexOf(q),
              has = i <= (mem.far || 0)
            b.append(decorChip(q, !has), make('small', has ? 'Yours' : worlds[i].at))
            b.className = 'plot' + (has ? '' : ' poor')
            b.setAttribute('aria-label', q.name + ', ' + (has ? 'yours' : 'reach ' + worlds[i].name))
          }
          return b
        },
        (q) => {
          if (plot !== 'own') {
            const i = keepsakes.indexOf(q)
            tip.textContent =
              q.name +
              (i <= (mem.far || 0) ? ' from ' : ': reach ') +
              worlds[i].name +
              (i <= (mem.far || 0) ? '' : ' at ' + worlds[i].at)
            tone(440, 440, 0.1, 'triangle', 0.08)
            return
          }
          const spare = (I.own[q.id] || 0) - I.put.filter((p) => p.k === q.id).length
          if (I.put.length >= 24) {
            tip.textContent = 'The island is full. Put something away first.'
            return
          }
          if (spare < 1) {
            if (mem.bank < q.cost) {
              tip.textContent = q.name + ' costs ' + q.cost + ' stars. You have ' + mem.bank + '.'
              tone(196, 165, 0.18, 'triangle', 0.12)
              return
            }
            mem.bank -= q.cost
            I.own[q.id] = (I.own[q.id] || 0) + 1
          }
          const taken = [...I.put, ...folk],
            [u, v] = Array.from({ length: 24 }, () => [rnd(-0.6, 0.6), rnd(0.05, 0.62)])
              .map((e) => [...e, Math.min(9, ...taken.map((t) => Math.hypot(t.u - e[0], t.v - e[1])))])
              .sort((a, b) => b[2] - a[2])[0]
          I.put.push({ k: q.id, u: +u.toFixed(3), v: +v.toFixed(3) })
          const n = I.put.length - 1
          save()
          thud(1.6, 0.4)
          climb5(5, 5, 0.16)
          buzz([20, 20, 40])
          show('isle')
          held = n
          turnTo(q)
          retell()
        },
        () => {},
      )
    retell = advise
    turnTo = (q) => pg.find(q)
    tray.append(
      tabs(
        [
          ['own', 'Decorations'],
          ['won', 'Keepsakes'],
        ],
        plot,
        (k) => {
          plot = k
          show('isle')
        },
      ),
      tip,
      pg.grid,
      pg.flip,
      wide,
    )
    box.append(scene, tray)
    pg.find(list[0])
    advise()
  },
})
