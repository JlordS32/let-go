const tick = (d) => {
  if (paused) return
  clock += d
  if (boot && clock > 2.4) {
    boot = false
    document.body.classList.remove('boot')
  }
  if (count > 0) {
    count -= d
    return
  }
  if (state === 'ready') {
    const g = G.hook,
      a = TAU / 4 + 0.85 * Math.sin(clock * 2.2),
      v = -0.85 * 2.2 * Math.cos(clock * 2.2) * 110,
      p = G.p
    p.x = g.x + Math.cos(a) * 110
    p.y = g.y + Math.sin(a) * 110
    p.vx = Math.sin(a) * v
    p.vy = -Math.cos(a) * v
    G.jelly(d)
  }
  if (stop > 0) {
    stop -= d
    return
  }
  {
    const c = G.cine
    if (c && state === 'play') {
      c.t += d
      if (c.t < c.wind) slow = c.big ? 0.2 : 0.5
      else {
        if (!c.boom) G.blast()
        if (G.comet <= 0 && c.t - (c.out || 0) > 0.6) G.cine = null
      }
    } else if (c && state !== 'play') G.cine = null
  }
  slow = Math.min(1, slow + d * 4)
  if (state === 'play' && G.due > 0 && (G.due -= d) <= 0) {
    if (G.comet > 0) G.due = 0.2
    else {
      pickOne()
      if (paused) return
    }
  }
  if (state === 'play') G.step(d * slow * (G.on.clock > 0 ? 0.68 : 1))
  if (state === 'dead') playSong(d)
  shake *= Math.exp(-9 * d)
  for (const q of parts) {
    q.x += q.vx * d
    q.y += q.vy * d
    q.vx *= 1 - 3 * d
    q.vy *= 1 - 3 * d
    q.life -= q.d * d
  }
  parts = parts.filter((q) => q.life > 0)
  for (const q of pops) q.t += d * 3.5
  pops = pops.filter((q) => q.t < 1)
}

let res = 2,
  slowFor = 0

const proof = {}

let lens = 0

const scene = () => {
  const v = view(),
    r = Math.min(res, devicePixelRatio || 1, Math.max(0.75, Math.sqrt(1.6e6 / (v.w * v.h || 1)))),
    bw = Math.round(v.w * r),
    bh = Math.round(v.h * r)
  if (cv.width !== bw || cv.height !== bh) {
    cv.width = bw
    cv.height = bh
  }
  glass.k = r * v.k
  glass.x = Math.round(r * v.ox)
  glass.y = Math.round(r * v.oy)
  x.setTransform(r, 0, 0, r, 0, 0)
  dusk += ((state === 'ready' ? 0 : 1) - dusk) * follow(0.06)
  x.fillStyle = paintSky(x, G.turn < 1 ? G.from : G.stage, v.h, dusk)
  x.fillRect(0, 0, v.w, v.h)
  const s = calm || paused ? 0 : shake
  x.translate(v.ox + rnd(-s, s) * v.k, v.oy + rnd(-s, s) * v.k)
  x.scale(v.k, v.k)
  x.save()
  x.beginPath()
  x.rect(0, -v.oy / v.k, W, v.h / v.k + 20)
  x.clip()
  {
    const c = G.cine,
      on = c && G.comet > 0 && !calm
    lens +=
      ((on ? (c.t < c.wind ? (c.big ? 0.5 : 0.2) : c.big ? 0.12 : 0.08) : 0) - lens) *
      follow(on && c.t > c.wind ? 0.2 : 0.07)
  }
  const zz = 1 + clamp(G.zoom, 0, 0.14) + lens,
    lk = Math.min(1, lens * 7),
    lx = lerp(300, G.p.x, lk),
    ly = lerp(H / 2, G.p.y - G.cam, lk)
  x.save()
  x.translate(lx, ly)
  x.scale(zz, zz)
  x.rotate(state === 'play' ? G.lean : 0)
  x.translate(-lx, -ly)
  G.draw()
  menuShore(beat / 60)
  const cy = -G.cam
  for (const q of parts) {
    x.globalAlpha = Math.min(1, q.life * 2)
    if (q.set) {
      x.save()
      x.translate(q.x, q.y + cy)
      x.rotate(q.i + q.life * 2)
      x.scale(q.r, q.r)
      q.set.bit(q.i)
      x.restore()
    } else disc(q.x, q.y + cy, q.r * q.life, q.color)
  }
  x.globalAlpha = 1
  for (const q of pops) {
    x.globalAlpha = 1 - q.t
    x.strokeStyle = q.color
    x.lineWidth = 9 * (1 - q.t)
    x.beginPath()
    x.arc(q.x, q.y + cy, q.r + q.t * 70, 0, TAU)
    x.stroke()
  }
  x.globalAlpha = 1
  x.restore()
  if (state === 'play' && G.cine?.boom) {
    const c = G.cine,
      a = c.t - c.wind,
      t = v.oy / v.k,
      f = Math.max(0, 1 - a / (c.big ? 0.55 : 0.28)) * (calm ? 0.12 : c.big ? 0.8 : 0.22)
    if (G.comet > 0) {
      const g = x.createRadialGradient(300, H / 2, H * 0.3, 300, H / 2, H * 0.68)
      g.addColorStop(0, c.big ? 'rgba(95,200,255,0)' : 'rgba(255,190,60,0)')
      g.addColorStop(
        1,
        (c.big ? 'rgba(95,200,255,' : 'rgba(255,190,60,') +
          (0.42 + 0.12 * Math.sin(clock * 18)) * Math.min(1, G.comet * 2) +
          ')',
      )
      x.fillStyle = g
      x.fillRect(0, -t, W, H + t * 2)
    }
    if (f > 0) {
      x.fillStyle = 'rgba(255,255,255,' + f + ')'
      x.fillRect(0, -t, W, H + t * 2)
    }
  }
  if (state === 'play' && G.heat > 0.1 && G.comet <= 0) {
    const t = v.oy / v.k,
      g = x.createRadialGradient(300, H / 2, H * 0.32, 300, H / 2, H * 0.7),
      q = HEAT[Math.max(1, Math.round(G.heat))],
      a = Math.round(clamp(G.heat * (0.13 + 0.035 * Math.sin(clock * 7)), 0, 0.75) * 255)
        .toString(16)
        .padStart(2, '0')
    g.addColorStop(0, q + '00')
    g.addColorStop(1, q + a)
    x.fillStyle = g
    x.fillRect(0, -t, W, H + t * 2)
  }
  if (state === 'play' && G.pain > 0) {
    const t = v.oy / v.k,
      a = G.pain,
      g = x.createRadialGradient(300, H / 2, H * 0.16, 300, H / 2, H * 0.66)
    g.addColorStop(0, 'rgba(255,30,70,' + a * a * 0.2 + ')')
    g.addColorStop(1, 'rgba(255,20,62,' + Math.min(0.85, a * 0.95) + ')')
    x.fillStyle = g
    x.fillRect(-60, -t - 60, W + 120, H + t * 2 + 120)
  }
  if (state === 'play' && G.crash > 0) {
    const t = v.oy / v.k,
      a = G.crash
    x.fillStyle = 'rgba(40,46,80,' + a * 0.42 + ')'
    x.fillRect(0, -t, W, H + t * 2)
    x.save()
    x.translate(300, H * 0.36)
    x.globalAlpha = Math.min(1, a * 1.6)
    const f = 1 - a
    for (const e of [-1, 1]) {
      x.save()
      x.translate(e * f * 70, f * f * 150)
      x.rotate(e * f * 0.5)
      x.beginPath()
      x.moveTo(0, -90)
      x.lineTo(e * 10, -30)
      x.lineTo(e * -8, 10)
      x.lineTo(e * 12, 50)
      x.lineTo(0, 90)
      x.lineTo(e * 260, 90)
      x.lineTo(e * 260, -90)
      x.clip()
      text(G.lost, 0, 0, 112, '#ffdf3d')
      x.restore()
    }
    x.restore()
    x.globalAlpha = 1
  }
  if (state === 'play') {
    x.textAlign = 'left'
    x.textBaseline = 'middle'
    x.font = face(70 * (1 + Math.min(1, G.bump) * 0.1), 700)
    x.fillStyle = 'rgba(28,32,96,.25)'
    x.fillText(climbed(), 30, 63)
    x.fillStyle = '#ffffff'
    x.fillText(climbed(), 30, 58)
    G.hud()
  }
  if (state === 'ready') {
    const y = H * 0.13,
      o = boot ? clock : 9
    logo(x, 290, y + (H < 1180 ? 118 : 104), 0.92, o, { wing: wings[0], hat: hats[0] })
    x.globalAlpha = clamp((o - 0.7) * 3, 0, 1)
    x.save()
    x.translate(48, 56)
    paper(x, 20, 'plain', true, looks.plain, false)
    x.restore()
    x.textAlign = 'left'
    x.textBaseline = 'middle'
    x.font = face(30, 700)
    x.fillStyle = '#ffffff'
    x.fillText(mem.bank, 80, 58)
    if (best())
      text(
        'Best ' + best() + (rivalNow() ? ', beat ' + rivalNow().name + ' at ' + rivalNow().at : ''),
        300,
        y + (H < 1180 ? 152 : 166),
        30,
        '#ffffff',
      )
    x.globalAlpha = 1
  }
  if (state === 'play' && mem.stat.runs < 3 && G.lit.length < 5 && G.comet <= 0) {
    const go = G.hook && G.plan && G.time >= G.plan.t - 0.1,
      down = G.held && !go,
      y = H * 0.8,
      p = (clock * 1.6) % 1
    if (G.lit.length < 3 && mem.stat.runs < 2) {
      box(go ? '#ffdf3d' : '#1c2060', 160, y + 74, 280, 60, 30)
      text(go ? 'Let go!' : down ? 'Keep holding' : 'Press and hold', 300, y + 105, 32, go ? INK : '#ffffff')
    }
    x.save()
    x.translate(300, y)
    x.scale(0.8, 0.8)
    x.globalAlpha = clamp(1 - (G.lit.length - 3) / 2, 0.35, 1)
    if (down) {
      x.strokeStyle = '#ffffff'
      x.lineWidth = 5
      x.globalAlpha = (1 - p) * 0.8
      x.beginPath()
      x.arc(0, 0, 34 + p * 34, 0, TAU)
      x.stroke()
    }
    {
      const h = down ? 0 : -15,
        c = go ? '#ffdf3d' : '#ffffff'
      box('#0c0b3455', -31, h - 29, 62, 124, 31)
      box(c, -26, h - 24, 52, 114, 26)
      box(shade(c, -0.14), -16, h - 15, 32, 34, 15)
    }
    x.restore()
  }
  if (count > 0) {
    const n = Math.ceil(count * 2),
      k = 1 - ((count * 2) % 1)
    x.globalAlpha = 1 - k * 0.5
    text(n, 300, H * 0.42, 190 + k * 50, CREAM)
    x.globalAlpha = 1
  }
  if (state === 'dead') {
    const u = clamp((clock - deadAt - 0.3) / 0.55, 0, 1),
      e = 1 - (1 - u) ** 3,
      pulse = Math.exp(-7 * (clock - song.hit)),
      free = H - 490,
      ch = clamp(free / 0.9, 720, 980),
      k = Math.min(0.9, free / ch),
      top = v.oy / v.k
    x.fillStyle = 'rgba(23,27,82,' + 0.94 * e + ')'
    x.fillRect(0, -top, W, H + top * 2)
    if (u > 0) {
      x.save()
      x.translate(300, 34 + (ch * k) / 2 + (1 - e) * H)
      x.rotate(0.12 * (1 - e))
      x.scale(k, k)
      x.translate(-300, -ch / 2)
      x.fillStyle = 'rgba(28,32,96,.35)'
      x.beginPath()
      x.roundRect(0, 14, W, ch, 44)
      x.fill()
      const th = song.done ? Math.max(0, 1 - (clock - song.end) * 7) : 0,
        key = [deadAt, ch, song.i, pulse > 0.03 ? clock : 0, th ? clock : 0, song.done, haul.twice].join()
      if (proof.key !== key) {
        proof.key = key
        const q = (proof.e ??= document.createElement('canvas')),
          z = Math.min(2, k * v.k * r)
        q.width = W * z
        q.height = ch * z
        const c = q.getContext('2d')
        c.scale(z, z)
        print(c, ch, song.i, pulse > 0.03 ? pulse : 0, song.done, th)
      }
      x.drawImage(proof.e, 0, 0, W, ch)
      x.restore()
      const y = 34 + ch * k,
        nx = stages.find((q) => q[0] > G.score),
        rk = mem.runs.indexOf(mine) + 1
      x.globalAlpha = clamp((u - 0.8) * 5, 0, 1)
      const low = haul.did.length
        ? (haul.did.length > 1
            ? haul.did.length + ' challenges done'
            : kinds[haul.did[0].k].say(haul.did[0].n) + ', done') +
          ', +' +
          haul.won +
          ' stars'
        : news.length
          ? news.length > 1
            ? news.length + ' new looks unlocked'
            : 'New look unlocked: ' + news[0].name
          : G.wins.length
            ? 'You passed ' +
              (G.wins.length > 2 ? G.wins.length + ' rivals' : G.wins.map((q) => q.name).join(' and ')) +
              ', +' +
              G.wins.reduce((n, q) => n + q.pay, 0) +
              ' stars'
            : G.second
              ? 'Extra chance runs stay off your best list'
              : nearly()
                ? kinds[nearly().k].say(nearly().n) + ': ' + nearly().p
                : mem.stat.runs > 2 && eggs().length
                  ? mem.bank < price()
                    ? price() - mem.bank + ' stars to your next pull'
                    : 'You have enough stars for a pull'
                  : ''
      x.font = face(25)
      text(low, 300, y + 52, 24 * Math.min(1, 560 / x.measureText(low).width), '#ffdf3d')
      const S = G.stage,
        A = worlds[S].at,
        nb = worlds[S + 1],
        B = nb ? nb.at : Math.max(G.score, G.begin + best(), A + 1),
        m = 1 - (1 - clamp((clock - deadAt - 1) / 1.1, 0, 1)) ** 3,
        X = (n) => 92 + 416 * clamp((n - A) / (B - A), 0, 1),
        at = Math.min(462, lerp(92, X(G.score), m)),
        py = y + 112,
        mid = middle(S),
        prizeAt = chestAhead(S) && G.score < mid ? mid - G.score : 0,
        gate = nb ? B - G.score : 1e9,
        was = haul.best && haul.best + G.begin,
        beat = was - G.score,
        foe = faced(),
        chase = foe ? foe.at - climbed() : 1e9,
        hot = Math.min(gate, beat > 0 ? beat : 1e9) < (B - A) * 0.2,
        duel = foe && chase < gate && (chase < 250 || chase < foe.at * 0.4)
      box('#ffffff30', 92, py - 7, 416, 14, 7)
      x.strokeStyle = '#ffffff80'
      x.lineWidth = 4
      x.lineCap = 'round'
      x.setLineDash([1, 12])
      x.beginPath()
      x.moveTo(at, py)
      x.lineTo(508, py)
      x.stroke()
      x.setLineDash([])
      box('#ffdf3d', 92, py - 7, Math.max(14, at - 92), 14, 7)
      for (const [u, w] of nb
        ? [
            [92, worlds[S]],
            [508, nb],
          ]
        : [[92, worlds[S]]]) {
        const k = u > 300 && hot && m === 1 ? 1 + 0.1 * Math.sin(clock * 7) : 1
        x.save()
        x.translate(u, py)
        x.scale(k, k)
        disc(0, 3, 27, '#0c0b3455')
        disc(0, 0, 27, '#ffffff')
        disc(0, 0, 22, flat(worlds.indexOf(w)))
        paper(x, 10, 'plain', true, '#ffffff', false)
        x.restore()
      }
      if (prizeAt) {
        x.save()
        x.translate(X(mid), py + 6)
        x.scale(0.34, 0.34)
        crate(0, 0, 0)
        x.restore()
      }
      if (was > A && was < B && was !== G.score) {
        const u = X(was)
        x.save()
        x.translate(u, py - 8)
        ln(4, '#ffffff', 0, 0, 0, -34)
        poly('#ff5f8f', 0, -36, 24, -27, 0, -18)
        x.restore()
      }
      if (foe && G.begin + foe.at > A && G.begin + foe.at < B) {
        x.save()
        x.translate(X(G.begin + foe.at), py - 4)
        mug(foe, false, -1)
        x.restore()
      }
      x.save()
      x.translate(at, py - 4)
      x.scale(1.05, 1.05)
      hero({ ...pose(0, 0), lx: 1, ly: 0, dead: false, rim: 1 }, { wing: pickOf('wing'), hat: pickOf('hat') })
      x.restore()
      const near = duel
        ? (fresh && was ? 'New best! ' : '') + (chase < 120 ? 'Only ' : '') + chase + ' from ' + foe.name
        : prizeAt
          ? (fresh && was ? 'New best! ' : '') + prizeAt + ' more to a chest'
          : fresh
            ? gate < 1e9
              ? (was ? 'New best! ' : '') + gate + ' more to ' + nb.name
              : 'New best!'
            : beat > 0 && beat < gate
              ? (hot ? 'Only ' : '') + beat + ' from your best'
              : gate < 1e9
                ? (hot ? 'Only ' : '') + gate + ' from ' + nb.name
                : ''
      x.font = face(26, 700)
      text(near, 300, py + 54, 27 * Math.min(1, 540 / x.measureText(near).width), '#ffffff')
      x.globalAlpha = 1
    }
  }
  x.restore()
}

const FULL = ['moth', 'shop', 'index', 'isle', 'sets']

const render = () => {
  mixer()
  const full = FULL.includes(panel)
  if (!full) scene()
  const c = full && $('show')
  if (c) {
    const late = beat / 60
    if (panel === 'shop') rolling(late)
    idle = (idle + late) % 1000
    for (const k of ['hop', 'poke', 'cheer']) stand[k] += late
    const cw = c.clientWidth,
      ch = c.clientHeight,
      q = Math.min(res, devicePixelRatio || 1, Math.sqrt(1.6e6 / (cw * ch || 1))),
      dock = c.closest('#inner')?.querySelector('.dock'),
      th = dock ? dock.offsetHeight : 0,
      vh = ch - th
    if (th !== dockH) {
      dockH = th
      document.documentElement.style.setProperty('--t', th + 'px')
    }
    if (c.width !== Math.round(cw * q) || c.height !== Math.round(ch * q)) {
      c.width = Math.round(cw * q)
      c.height = Math.round(ch * q)
    }
    onto(c.getContext('2d'), () => {
      const k = clock,
        u = cw / W,
        entry = panel === 'index' ? leaf_ : null,
        seen = entry && knows(entry.key),
        home = entry ? entry.i : Math.min(mem.far || 0, HAVEN)
      clock = idle
      x.setTransform(q, 0, 0, q, 0, 0)
      if (panel === 'shop') {
        lobby(cw, vh, ch)
        gacha(cw, vh, ch)
        clock = k
        return
      }
      if (panel === 'sets') {
        runway(cw, vh, ch, late)
        clock = k
        return
      }
      if (panel === 'isle') {
        roamers(late)
        plant(cw, vh, ch, late)
        clock = k
        return
      }
      x.fillStyle = paintSky(x, home, ch)
      x.fillRect(0, 0, cw, ch)
      x.save()
      x.scale(u, u)
      x.globalAlpha = 0.5
      const t = tile(home),
        y = (idle * 14) % 900
      for (let i = -1; i < Math.ceil(ch / u / 900) + 1; i++) x.drawImage(t, 0, y + i * 900, W, 900)
      x.restore()
      if (entry) {
        sea(x, vh + 26 * Z, -10, cw + 20, ch + 80, 0, idle, 0.8, worlds[home])
        if (!seen) {
          x.fillStyle = 'rgba(28,32,96,.55)'
          x.fillRect(0, 0, cw, ch)
        }
      }
      const w = wearing(look?.k, look?.q)
      if (entry) {
        w.trail = trails[0]
        w.aura = auras.find((q) => q.id === 'none')
        w.hat = hats[0]
        w.wing = entry.i ? trophies[entry.i - 1] : wings[0]
      }
      const low = (entry ? 132 : 116) * Z,
        z = clamp((vh - low - (entry ? 150 : 118) * Z) / (entry ? 62 : 66), 1.3, entry ? 4.4 : 4.8),
        bx = cw / 2,
        by = vh - low - z * 9,
        s = stand
      x.save()
      x.translate(bx, by)
      disc(0, -z * 24, z * 58, '#ffffff1a')
      disc(0, -z * 24, z * 44, '#ffffff1f')
      x.scale(z, z)
      el(0, 9, 40, 9, 'rgba(28,32,96,.28)')
      x.fillStyle = '#d5dcff'
      x.beginPath()
      x.ellipse(0, 5, 36, 8.5, 0, 0, Math.PI)
      x.lineTo(-36, 0)
      x.lineTo(36, 0)
      x.fill()
      el(0, 0, 36, 8.5, '#ffffff')
      el(0, 0, 28, 6, '#e8ecff')
      const h = clamp(s.hop / 0.5, 0, 1),
        up = -30 * Math.sin(h * Math.PI),
        land = s.hop > 0.5 ? Math.exp(-7 * (s.hop - 0.5)) * Math.cos(20 * (s.hop - 0.5)) : 0,
        poke = Math.exp(-6 * s.poke) * Math.cos(22 * s.poke),
        sq = 1 + 0.18 * land + 0.22 * poke - 0.06 * Math.sin(h * Math.PI) + 0.02 * Math.sin(idle * 3),
        spin = h < 1 && !calm ? Math.sin(h * Math.PI) * 0.25 : 0
      if (entry && !entry.i && !entry.draw && seen) {
        x.save()
        x.scale(1.15, 1.15)
        x.lineCap = x.lineJoin = 'round'
        keepsakes[0].draw()
        x.restore()
      } else if (entry && (entry.draw || !seen)) {
        x.save()
        x.translate(0, -30 + up + Math.sin(idle * 2) * 2)
        x.scale(0.72 * sq, 0.72 * (2 - sq))
        if (seen) entry.draw()
        else say(x, '?', 0, 4, 70, '#ffffff')
        x.restore()
      } else {
        x.save()
        x.translate(0, -21 + up)
        if (!entry) curl(w.trail, 0, 0, 1.15)
        x.restore()
        x.save()
        x.translate(0, up)
        x.scale(sq, 2 - sq)
        x.translate(0, -22)
        x.rotate(spin)
        if (w.aura?.rare === 4) x.scale(0.7, 0.7)
        const near = idle - s.seen < 2
        doll(w, near ? { lx: s.x, ly: s.y } : {})
        x.restore()
      }
      if (s.cheer < 1.2)
        for (let i = 0; i < 22; i++) {
          const a = i * 2.4,
            l = (24 + ((i * 13) % 34)) * (1 - Math.exp(-4 * s.cheer))
          x.globalAlpha = clamp(1.2 - s.cheer, 0, 1)
          x.fillStyle = ['#ffdf3d', '#ffffff', '#ff8fc4', '#86e8ff'][i % 4]
          x.save()
          x.translate(Math.cos(a) * l, -24 + Math.sin(a) * l + s.cheer ** 2 * 20)
          x.rotate(a + s.cheer * 4)
          x.fillRect(-2.4, -1.3, 4.8, 2.6)
          x.restore()
        }
      x.restore()
      clock = k
    })
  }
}

let idle = 0,
  Z = 1,
  dockH = -1

let then = 0,
  left = 0

const last = { x: 0, y: 0, cam: 0, sea: 0 }

let beat = 1,
  pace = STEP

const remember = () => {
  last.x = G.p.x
  last.y = G.p.y
  last.cam = G.cam
  last.sea = G.sea
}

const between = (f, draw) => {
  const p = G.p,
    now = { x: p.x, y: p.y, cam: G.cam, sea: G.sea },
    near = (a, b) => (Math.abs(a - b) < 60 ? lerp(a, b, f) : b)
  if (window.bot || paused || f >= 1) return draw()
  p.x = near(last.x, now.x)
  p.y = near(last.y, now.y)
  G.cam = near(last.cam, now.cam)
  G.sea = near(last.sea, now.sea)
  try {
    draw()
  } finally {
    p.x = now.x
    p.y = now.y
    G.cam = now.cam
    G.sea = now.sea
  }
}

const follow = (k) => 1 - (1 - k) ** beat

const LOW = 0.75

const beats = { quick: 0, late: 0 }

const steady = (d) => {
  if (!window.Phone?.pace || paused || panel || state !== 'play') return
  if (d < 0.0125) beats.quick++
  else beats.late++
  if (beats.quick + beats.late < 500) return
  if (beats.quick > 60 && beats.late > beats.quick * 0.2) Phone.pace(60)
  beats.quick = beats.late = 0
}

const falls = []

const rescueGame = () => {
  const now = performance.now()
  left = 0
  x = cv.getContext('2d', { alpha: false })
  x.setTransform(1, 0, 0, 1, 0, 0)
  x.globalAlpha = 1
  while (falls.length && now - falls[0] > 4000) falls.shift()
  falls.push(now)
  if (falls.length < 3) return
  falls.length = 0
  track('recover', { state, panel: panel || 'none' })
  try {
    if (state === 'play') die()
  } catch (e) {
    trouble(e, 'rescue')
  }
  trying = twist = null
  paused = false
  count = 0
  chores.length = 0
  hide()
  reset()
  save()
  stash()
}

const loop = (t) => {
  const real = clamp((t - then) / 1000, 0, 0.25),
    d = Math.min(state === 'play' ? 0.066 : 0.25, real)
  then = t
  pace += (d - pace) * 0.04
  slowFor = pace > 0.0185 ? slowFor + 1 : 0
  if (slowFor > 24 && res > LOW) {
    res = Math.max(LOW, res - (pace > 0.027 ? 0.5 : 0.25))
    track('speed.drop', { res, state })
    slowFor = 0
    pace = STEP
  }
  requestAnimationFrame(loop)
  try {
    if (!window.bot) {
      left += d
      while (left >= STEP) {
        remember()
        tick(STEP)
        left -= STEP
      }
    }
    beat = Math.max(0.2, d * 60)
    between(left / STEP, render)
    if (reels.length) playReels(d)
    tidy(state === 'play' ? 1.5 : 4)
    steady(d)
  } catch (e) {
    console.error(e)
    trouble(e, state + (panel ? '/' + panel : ''))
    rescueGame()
  }
}
