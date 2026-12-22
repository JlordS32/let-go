Object.assign(swing, {
  star(g, near) {
    const hooked = g === this.hook,
      R = (g.kind === 'boost' || g.kind === 'gold' || GIFTS[g.kind] ? 26 : 21) + (near ? 2 : 0),
      size = bigness(g),
      shiver = g.kind === 'crumble' && hooked ? g.hold * 4 : 0,
      since = this.time - Math.max(g.hitAt ?? -9, g.freeAt ?? -9),
      pop = 1 + 0.5 * Math.exp(-6 * since) * Math.cos(20 * since) + (hooked ? this.charge * 0.35 : 0),
      tug = hooked ? 10 * Math.exp(-5 * since) : 0,
      ta = Math.atan2(this.p.y - g.y, this.p.x - g.x)
    const gx = g.x + rnd(-shiver, shiver) + Math.cos(ta) * tug,
      gy = g.y + rnd(-shiver, shiver) + Math.sin(ta) * tug
    if (g.lit) glow(x, gx, gy, 66 + 100 * Math.exp(-3 * since), '#fff0a0', 0.55 + 0.45 * Math.exp(-3 * since))
    else if (g.kind === 'gold') glow(x, gx, gy, 100 + 8 * Math.sin(clock * 5), '#ffe97a', 0.9)
    else if (g.kind === 'comet') {
      glow(x, gx, gy, 120 + 12 * Math.sin(clock * 5), '#7fe9ff', 1)
      for (let i = 0; i < 14; i++) {
        const a = clock * 3.4 - i * 0.16
        for (const e of [0, Math.PI])
          disc(
            gx + Math.cos(a + e) * 46,
            gy + Math.sin(a + e) * 46,
            5 * (1 - i / 14),
            i ? '#7fe9ff' : '#ffffff',
          )
      }
    }
    if (g.way === 'road' && !g.lit) glow(x, gx, gy, 74, '#ffd21f', 0.8)
    if (g.way === 'blink' && !g.lit) {
      x.strokeStyle = '#ffffff'
      x.lineWidth = 3
      x.setLineDash([5, 9])
      x.beginPath()
      x.arc(gx, gy, 32, 0, TAU)
      x.stroke()
      x.setLineDash([])
    }
    if (g.way === 'lift' && g.ride > 0)
      for (let i = 0; i < 3; i++) {
        const u = (clock * 1.5 + i / 3) % 1,
          a = x.globalAlpha
        x.globalAlpha = a * Math.sin(u * Math.PI)
        x.lineCap = x.lineJoin = 'round'
        ln(7, '#7ff5ff', gx - 17, gy - 34 - u * 44, gx, gy - 50 - u * 44, gx + 17, gy - 34 - u * 44)
        x.globalAlpha = a
      }
    if (!g.lit && !hooked && g.kind !== 'plain' && g.kind !== 'crumble') {
      const u = 45 + 1.6 * Math.sin(clock * 3 + g.n)
      glow(x, gx, gy, 84, '#ffffff', 0.75)
      for (let i = 0; i < 3; i++) {
        const a = clock * 1.6 + g.n + (i * TAU) / 3
        twinkle(gx + Math.cos(a) * (u + 12), gy + Math.sin(a) * (u + 12), 8, '#ffffff')
      }
      x.fillStyle = shade(base[g.kind], 0.72)
      x.strokeStyle = '#ffffff'
      x.lineWidth = 4
      x.beginPath()
      x.arc(gx, gy + 1, u, 0, TAU)
      x.fill()
      x.stroke()
      x.lineCap = 'round'
      x.lineWidth = 5
      x.beginPath()
      x.arc(gx, gy + 1, u - 9, 3.6, 4.3)
      x.stroke()
    }
    x.save()
    x.translate(gx, gy)
    x.rotate(
      Math.sin(clock * 1.4 + g.n) * 0.12 +
        this.wind * 0.0004 +
        (hooked ? Math.sin(since * 16) * 0.25 * Math.exp(-4 * since) : 0),
    )
    x.scale(pop * size, pop * size)
    paper(
      x,
      R,
      g.kind,
      !!g.lit || hooked,
      g.lit || hooked ? looks[g.kind] : g.way === 'road' ? '#ffe98a' : base[g.kind],
      near && !g.lit && !hooked,
    )
    x.restore()
  },
  jelly(d) {
    const p = this.p,
      b = (this.goo ??= Array.from({ length: GOO }, () => ({ r: 0, v: 0 }))),
      w = this.was || { x: p.vx, y: p.vy }
    let ax = (p.vx - w.x) / d,
      ay = (p.vy - w.y) / d
    this.was = { x: p.vx, y: p.vy }
    const n = Math.hypot(ax, ay) || 1,
      soft = n / (1 + n / 4200),
      sp = Math.hypot(p.vx, p.vy),
      va = Math.atan2(p.vy, p.vx),
      aa = Math.atan2(ay, ax),
      g = this.hook,
      ra = g ? Math.atan2(g.y - p.y, g.x - p.x) : 0,
      old = b.map((q) => q.r)
    let sum = 0
    b.forEach((q, i) => {
      const a = (i * TAU) / GOO,
        l = old[(i + GOO - 1) % GOO],
        r = old[(i + 1) % GOO],
        aim =
          Math.min(0.2, sp / 4200) * Math.cos(2 * (a - va)) +
          (g ? 0.2 * Math.max(0, Math.cos(a - ra)) ** 6 : 0),
        pull = soft * 0.034 * Math.cos(2 * (a - aa))
      q.v += ((aim - q.r) * 430 + (l + r - 2 * q.r) * 260 + pull - q.v * 7.5) * d
      q.r = clamp(q.r + q.v * d, -0.38, 0.55)
      sum += q.r
    })
    for (const q of b) q.r -= sum / GOO
    this.eyeV =
      (this.eyeV || 0) + (-(this.eye || 0) * 380 - (this.eyeV || 0) * 11 - clamp(ay, -5000, 5000) * 0.12) * d
    this.eye = clamp((this.eye || 0) + this.eyeV * d, -4, 4)
  },
  me(p, close) {
    const c = this.cine
    if (c && this.comet > 0) {
      const u = clamp(c.t / c.wind, 0, 1),
        k = c.boom ? (c.big ? 1.45 : 1.2) : 1 + u * u * (c.big ? 0.95 : 0.45),
        j = calm || c.boom ? 0 : u * (c.big ? 6 : 3)
      x.save()
      x.translate(p.x + rnd(-j, j), p.y + rnd(-j, j))
      x.scale(k, k)
      x.translate(-p.x, -p.y)
    }
    if (this.on.giant > 0) {
      x.save()
      x.translate(p.x, p.y)
      const k = 1 + 0.95 * Math.min(1, this.on.giant * 2)
      x.scale(k, k)
      x.translate(-p.x, -p.y)
    }
    if (state !== 'dead' && this.comet <= 0) {
      x.save()
      x.translate(p.x, p.y)
      x.globalAlpha *= 0.92
      if (pickOf('aura').rare === 4) x.scale(0.8, 0.8)
      pickOf('aura').draw(clock)
      x.restore()
    }
    hero(
      {
        rim: 1,
        goo: this.goo?.map((q) => q.r),
        jig: this.eye,
        x: p.x,
        y: p.y,
        vx: p.vx,
        vy: p.vy,
        squash: this.squash,
        t: clamp(p.vx / 900, -0.5, 0.5),
        drag: clamp(-p.vy / 900, -1, 1),
        lx: close ? 0 : p.vx,
        ly: close ? 1 : p.vy,
        dead: state === 'dead' || this.pain > 0.4,
        pain: this.pain,
        scared: close,
      },
      { wing: pickOf('wing'), hat: pickOf('hat') },
    )
    if (this.on.giant > 0) x.restore()
    if (c && this.comet > 0) x.restore()
  },
  back() {
    const solid = this.turn < 1 ? null : baked(this.stage),
      lay = (i) => {
        const t = solid || tile(i),
          s = glass.k,
          y = (((-this.cam * 0.32) % 900) + 900) % 900
        x.save()
        if (Math.abs(t.width - W * s) < 1) {
          const h = t.height,
            low = Math.round(H * s)
          x.setTransform(1, 0, 0, 1, glass.x, glass.y)
          x.imageSmoothingEnabled = false
          for (let v = Math.round(y * s) - h; v < low; v += h) {
            const a = Math.max(0, v),
              b = Math.min(low, v + h)
            if (b > a) x.drawImage(t, 0, a - v, t.width, b - a, 0, a, t.width, b - a)
          }
        } else {
          x.setTransform(s, 0, 0, s, glass.x, glass.y)
          for (let v = y - 900; v < H; v += 900) x.drawImage(t, 0, v, W, 900)
        }
        x.restore()
      }
    const veil = lerp(1, 0.42, dusk)
    x.globalAlpha = solid ? 1 : veil
    lay(this.turn < 1 ? this.from : this.stage)
    x.globalAlpha = 1
    if (this.turn < 1) {
      const p = this.p,
        e = this.turn ** 2 * (3 - 2 * this.turn)
      x.save()
      x.beginPath()
      x.arc(p.x, p.y - this.cam, e * 1500, 0, TAU)
      x.clip()
      x.fillStyle = paintSky(x, this.stage, H, dusk)
      x.fillRect(-60, -300, W + 120, H + 700)
      x.globalAlpha = veil
      lay(this.stage)
      x.globalAlpha = 1
      x.restore()
      x.strokeStyle = '#ffffff'
      x.lineWidth = 14 * (1 - e)
      x.beginPath()
      x.arc(p.x, p.y - this.cam, e * 1500, 0, TAU)
      x.stroke()
    } else if (state !== 'ready') {
      this.sketched = ((this.sketched || 0) + 1) % 4
      if (!this.sketched && worlds[this.stage + 1]) {
        const e = sketchOn(this.stage + 1, 1)
        if (e.fresh) x.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1)
        e.fresh = false
      }
    }
    for (let i = 0; i < 16; i++) {
      const far = i % 3,
        y = (((i * 137 - this.cam * (0.05 + far * 0.05)) % (H + 20)) + H + 20) % (H + 20)
      disc((i * 223) % W, y, 1.6 + far * 0.8, 'rgba(255,255,255,' + (0.16 + far * 0.08) + ')')
    }
  },
  arch(i, y, t) {
    const w = worlds[i],
      tall = 74
    x.font = face(38, 700)
    const wide = x.measureText(w.name).width,
      k = Math.min(1, 430 / wide)
    for (const e of t ? [-1, 1] : [0]) {
      x.save()
      if (t) {
        x.beginPath()
        x.translate(e * t * 190, t * t * 620 - t * 120)
        x.translate(300 + e * 150, y)
        x.rotate(e * t * 0.9)
        x.translate(-300 - e * 150, -y)
        x.globalAlpha = clamp(2.2 - t, 0, 1)
        x.rect(e < 0 ? -20 : 300, y - 90, 320, 180)
        x.clip()
      }
      box('#1c206030', -10, y - tall / 2 + 8, 620, tall, 0)
      box('#ffffff', -10, y - tall / 2, 620, tall, 0)
      x.fillStyle = paintSky(x, i, H)
      x.fillRect(-10, y - tall / 2 + 6, 620, tall - 12)
      for (let a = 0; a < 31; a++)
        for (let b = 0; b < 2; b++)
          if ((a + b) % 2) box('#ffffff', a * 20 - 10, y + tall / 2 + b * 9 - 1, 20, 9, 0)
          else box('#1c2060', a * 20 - 10, y + tall / 2 + b * 9 - 1, 20, 9, 0)
      x.save()
      x.translate(300, y)
      x.scale(k, k)
      text(w.name, 0, 0, 38, '#ffffff')
      x.restore()
      for (const u of [36, 564]) {
        x.save()
        x.translate(u, y)
        paper(x, 15, 'plain', true, looks.plain, false)
        x.restore()
      }
      x.restore()
    }
  },
  props() {
    {
      const n = this.stage + 1,
        y = n < worlds.length ? -worlds[n].at * 10 : 1
      if (state !== 'ready' && y < 0 && y > this.cam - 120 && y < this.cam + H + 80) {
        x.globalAlpha = clamp((y - this.cam - 90) / 130, 0.12, 1)
        this.arch(n, y, 0)
        x.globalAlpha = 1
      }
      if (this.torn) this.arch(this.stage, this.torn.y, this.torn.t + 0.001)
    }
    for (const q of this.things) {
      if (q.y < this.cam - 60 || q.y > this.cam + H + 60) continue
      const z = this.time - q.hitAt
      x.save()
      x.globalAlpha = clamp((q.y - this.cam - 150) / 80, 0, 1)
      if (q.k === 'spike') this.rail(q)
      x.translate(q.x, q.y)
      if (q.k === 'drift') barb(q.r)
      if (q.k === 'spike') {
        barb(q.r)
        glare(0, 0, 0.95, 1, clamp((this.p.x - q.x) / 200, -1, 1))
        x.restore()
        continue
      }
      if (q.k === 'bump') {
        const k = boing(q, z)
        x.scale(k, 2 - k)
      } else if (q.k === 'drift' && q.s !== 'jelly' && q.vx > 0) x.scale(-1, 1)
      x.lineCap = x.lineJoin = 'round'
      skins[q.s](q)
      x.restore()
    }
    for (const q of this.bolts) {
      const a = this.cam - 40,
        b = Math.min(this.cam + H + 40, this.sea),
        laser = q.s === 'laser',
        c = laser ? '#ff5fd0' : '#fff3a0'
      if (q.t < 0) {
        const c = '#ff3348'
        x.globalAlpha = 0.35 + 0.3 * Math.sin(clock * 22)
        x.fillStyle = c
        x.fillRect(q.x - 30, a, 60, b - a)
        x.globalAlpha = 1
        x.strokeStyle = '#ffffff'
        x.lineWidth = 3
        x.setLineDash([10, 14])
        for (const e of [-30, 30]) {
          x.beginPath()
          x.moveTo(q.x + e, a)
          x.lineTo(q.x + e, b)
          x.stroke()
        }
        x.setLineDash([])
        continue
      }
      x.globalAlpha = clamp(1 - q.t / 0.35, 0, 1)
      if (laser) {
        x.fillStyle = c
        x.fillRect(q.x - 26, a, 52, b - a)
        x.fillStyle = '#ffffff'
        x.fillRect(q.x - 11, a, 22, b - a)
      } else
        for (const [w, k] of [
          [26, '#fff3a0'],
          [11, '#ffffff'],
        ]) {
          x.strokeStyle = k
          x.lineWidth = w
          x.lineJoin = 'round'
          x.beginPath()
          for (let y = a, i = 0; y < b + 40; y += 46, i++) x.lineTo(q.x + (i % 2 ? 18 : -18), y)
          x.stroke()
        }
      x.globalAlpha = 1
    }
  },
  draw() {
    this.back()
    x.save()
    x.translate(0, -this.cam)
    const gale = Math.abs(this.wind)
    if (gale > 20 || (this.w.ob.wind && this.gust > 0 && this.gust < 0.7)) {
      x.strokeStyle = '#ffffff'
      x.lineCap = 'round'
      x.lineWidth = 4
      x.globalAlpha = gale > 20 ? Math.min(0.35, gale / 800) : 0.15
      x.beginPath()
      for (let i = 0; i < 7; i++) {
        const u = ((((clock * (500 + i * 37) * this.dir + i * 211) % 760) + 760) % 760) - 80,
          y = this.cam + ((i * 97) % H)
        x.moveTo(u, y)
        x.lineTo(u - this.dir * (50 + (i % 4) * 22), y)
      }
      x.stroke()
      x.globalAlpha = 1
    }
    if (this.mark > 20) {
      const y = -this.mark * 10
      x.strokeStyle = '#ffffff88'
      x.lineWidth = 4
      x.lineCap = 'round'
      x.setLineDash([2, 15])
      x.beginPath()
      x.moveTo(10, y)
      x.lineTo(W - 10, y)
      x.stroke()
      x.setLineDash([])
      x.globalAlpha = clamp((y - this.cam - 175) / 60, 0, 1)
      text('Best', 46, y - 20, 20, '#ffffff')
      x.globalAlpha = 1
    }
    this.rival()
    const p = this.p,
      n = this.hook || this.near(),
      suit = setOn(),
      full = setFull(),
      strain = this.hook ? clamp((this.idle - 1.6) / 2.4, 0, 1) : 0,
      ropeC = strain
        ? hexMix(this.hook.kind === 'boost' ? '#ff9a4d' : '#ffdf3d', '#ff3348', strain)
        : this.hook?.kind === 'boost'
          ? '#ff9a4d'
          : '#ffdf3d'
    if (this.rays > 0) {
      x.save()
      x.translate(p.x, p.y)
      x.rotate(clock * 0.7)
      x.fillStyle = '#fff3a8'
      x.globalAlpha = Math.min(0.3, this.rays * 0.17)
      for (let i = 0; i < 12; i++) {
        x.rotate(TAU / 12)
        x.beginPath()
        x.moveTo(0, 0)
        x.lineTo(1500, -150)
        x.lineTo(1500, 150)
        x.fill()
      }
      x.restore()
      x.globalAlpha = 1
    }
    if (this.lines > 0) {
      x.strokeStyle = '#ffe2b0'
      x.lineCap = 'round'
      x.globalAlpha = this.lines * 0.28
      x.lineWidth = 4
      x.beginPath()
      for (let i = 0; i < 8; i++) {
        const y = this.cam + ((clock * 2100 + i * 311) % (H + 400)) - 200,
          u = (i * 173) % W
        x.moveTo(u, y)
        x.lineTo(u, y + 90 + (i % 5) * 40)
      }
      x.stroke()
      x.globalAlpha = 1
    }
    if (n && n !== this.last && !this.hook && this.comet <= 0 && state === 'play') {
      x.strokeStyle = '#ffffff88'
      x.lineWidth = 4
      x.lineCap = 'round'
      x.setLineDash([2, 13])
      x.beginPath()
      x.moveTo(p.x, p.y)
      x.lineTo(n.x, n.y)
      x.stroke()
      x.setLineDash([])
    }
    if (this.hook) {
      const g = n,
        h = g.hold,
        dx = p.x - g.x,
        dy = p.y - g.y,
        m = Math.hypot(dx, dy) || 1,
        w = 26 * Math.exp(-6 * h) * Math.sin(38 * h) - this.sense * 7 + (calm ? 0 : rnd(-9, 9) * strain),
        q = clamp(105 / m, 0.6, 1.5)
      x.lineCap = 'round'
      if (suit) suit.rope(g.x, g.y, p.x, p.y, (6 + this.charge * 6) * q)
      x.strokeStyle = ropeC
      x.lineWidth = (6 + this.charge * 6) * q * (1 - strain * 0.4)
      x.beginPath()
      x.moveTo(g.x, g.y)
      x.quadraticCurveTo(g.x + dx / 2 - (dy / m) * w, g.y + dy / 2 + (dx / m) * w, p.x, p.y)
      if (!suit) x.stroke()
      else if (strain) {
        x.globalAlpha = strain * 0.7
        x.stroke()
        x.globalAlpha = 1
      }
    }
    const low = Math.min(this.cam + H + 120, this.sea + 70)
    for (const g of this.pegs) {
      if ((state === 'ready' && g.y - this.cam < H * 0.36) || g.y < this.cam - 150 || g.y > low) continue
      x.globalAlpha =
        (awake(g, this.time) ? 1 : 0.16) *
        clamp((g.y - this.cam - 105) / 90, 0.1, 1) *
        (!g.seen && g !== n && g.y > p.y + 170 ? 0.4 : 1) *
        (this.w.ob.fade && !g.seen && g !== n && g.n % 2
          ? 0.3 + 0.7 * clamp(0.5 + Math.sin(this.time * 1.7 + g.n) * 0.9, 0, 1)
          : 1)
      this.star(g, g === n)
      x.globalAlpha = 1
    }
    this.props()
    for (const q of this.snaps) {
      const e = 1 - (1 - q.t) ** 3,
        ex = lerp(q.x, q.g.x, e),
        ey = lerp(q.y, q.g.y, e),
        w = 30 * (1 - q.t) * Math.sin(q.t * 16)
      x.strokeStyle = '#ffdf3d'
      x.globalAlpha = 1 - q.t
      x.lineCap = 'round'
      x.lineWidth = 4
      x.beginPath()
      x.moveTo(q.g.x, q.g.y)
      x.quadraticCurveTo((q.g.x + ex) / 2 + w, (q.g.y + ey) / 2 - w, ex, ey)
      x.stroke()
      x.globalAlpha = 1
    }
    if (this.plan && this.hook && state === 'play') {
      const c = this.plan,
        g = this.gate,
        e = c.t - this.time,
        on = Math.abs(e) <= this.tight(),
        show = clamp((0.7 - e) * 4, 0, 1)
      x.globalAlpha = show
      x.strokeStyle = '#ffdf3d'
      x.lineWidth = 5
      x.beginPath()
      x.arc(c.q.x, c.q.y, 38, 0, TAU)
      x.stroke()
      if (g) {
        x.globalAlpha = show
        this.band(g, on)
        const mid = g.pts.reduce((a, b) => (Math.abs(b[0]) < Math.abs(a[0]) ? b : a), g.pts[0] || [0, 0, 0])
        if (on) glow(x, mid[1], mid[2], 90, '#fff0a0', 0.9)
      }
      x.globalAlpha = 1
    }
    if (this.gone && this.hook && !this.gate && this.time - this.lastT < 0.3 && state === 'play') {
      x.globalAlpha = clamp((0.3 - this.time + this.lastT) * 3, 0, 0.6)
      this.band(this.gone, false)
      x.globalAlpha = 1
    }
    if (panel !== 'pick') this.labels()
    this.verdict()
    if (this.charge) {
      const at = this.hook || p,
        q = this.charge
      glow(x, at.x, at.y, 80 + q * 90, q >= 1 ? '#ffdf3d' : '#ffffff', q * 0.8)
      x.strokeStyle = q >= 1 ? '#ffdf3d' : '#ffffff'
      x.lineWidth = 6 + q * 4
      x.beginPath()
      x.arc(this.hook?.x ?? p.x, this.hook?.y ?? p.y, 58, -TAU / 4, -TAU / 4 + TAU * this.charge)
      x.stroke()
    }
    this.fx(0)
    {
      const hot = this.glide > 0 || this.charge > 0.3 || this.comet > 0
      const W0 = 9 + Math.min(8, this.chain) * 0.8 + (hot ? 6 : 0)
      if (this.lvl && !hot) {
        x.globalAlpha = Math.min(1, this.heat)
        sash(
          this.trail,
          { a: HEAT[this.lvl], b: HEAT[this.lvl] },
          W0 * (1.5 + this.heat * 0.22),
          false,
          true,
          this.steps,
        )
        x.globalAlpha = 1
      }
      sash(this.trail, pickOf('trail'), W0 + this.heat * 1.5, hot, this.chain > 1, this.steps)
    }
    const gh = this.old[Math.floor(this.time * 10)],
      gn = this.old[Math.floor(this.time * 10) + 1]
    if (gh && gn && state === 'play') {
      const f = (this.time * 10) % 1,
        gx = lerp(gh[0], gn[0], f),
        gy = lerp(gh[1], gn[1], f)
      x.globalAlpha = 0.3
      body({ x: gx, y: gy, vx: 0, vy: 0 }, 19, '#cfd8ff', this.ink, gn[0] - gh[0], gn[1] - gh[1])
      x.globalAlpha = 1
    }
    glow(
      x,
      p.x,
      p.y,
      90 + this.shine * 70 + this.heat * 14,
      this.comet > 0 ? '#ffb23c' : HEAT[this.lvl],
      0.2 + this.shine * 0.5,
    )
    if (this.comet > 0 && (!this.cine || this.cine.boom)) {
      blaze(p.x, p.y, Math.atan2(p.vy, p.vx), full, this.big)
    }
    const close = this.ice <= 0 && this.sea - p.y < 130 && state === 'play'
    this.me(p, close)
    this.fx(1)
    for (const q of this.rocks) {
      if (q.wait > 0) {
        const y = this.cam + 34,
          k = 1 + 0.18 * Math.sin(clock * 26)
        x.save()
        x.translate(q.x, y)
        x.scale(k, k)
        x.fillStyle = x.strokeStyle = '#ff3348'
        x.lineJoin = 'round'
        x.lineWidth = 6
        x.beginPath()
        x.moveTo(-15, -11)
        x.lineTo(15, -11)
        x.lineTo(0, 14)
        x.closePath()
        x.fill()
        x.stroke()
        x.restore()
        continue
      }
      if (q.s === 'icicle') {
        x.lineCap = 'round'
        for (const [u, v, l] of [
          [-12, 34, 34],
          [2, 40, 62],
          [14, 32, 26],
        ])
          ln(5, '#d9f3ffa0', q.x + u, q.y - v, q.x + u, q.y - v - l)
        glow(x, q.x, q.y, q.r * 2.6, DANGER, 0.7)
        x.save()
        x.translate(q.x, q.y)
        x.rotate(clamp(-q.vx / 900, -0.2, 0.2))
        skins.icicle(q)
        x.restore()
        continue
      }
      x.fillStyle = '#ff334870'
      x.beginPath()
      x.moveTo(q.x - q.r * 0.9, q.y)
      x.lineTo(q.x - q.vx * 0.18, q.y - q.r * 5.5)
      x.lineTo(q.x + q.r * 0.9, q.y)
      x.fill()
      x.save()
      x.translate(q.x, q.y)
      barb(q.r + 2)
      skins[q.s || 'meteor'](q)
      x.restore()
    }
    if (this.w.ob.dark && state === 'play') {
      const a = 0.62 * (this.comet > 0 ? 0.3 : 1) * this.turn,
        g = x.createRadialGradient(p.x, p.y, 120, p.x, p.y, 430)
      g.addColorStop(0, 'rgba(10,6,40,0)')
      g.addColorStop(1, 'rgba(10,6,40,' + a + ')')
      x.fillStyle = g
      x.fillRect(-60, this.cam - 60, W + 120, H + 120)
    }
    if (this.loot) {
      const l = this.loot,
        k = Math.cos(clock * 4),
        b = 1 + 0.06 * Math.sin(clock * 6)
      glow(x, l.x, l.y, 150, '#ffd21f', 0.75)
      x.save()
      x.translate(l.x, l.y)
      disc(0, 0, 54, shade('#ffd21f', 0.72))
      x.strokeStyle = '#ffffff'
      x.lineWidth = 4
      x.beginPath()
      x.arc(0, 0, 54, 0, TAU)
      x.stroke()
      for (let i = 0; i < 3; i++) {
        const a = clock * 1.6 + (i * TAU) / 3
        twinkle(Math.cos(a) * 66, Math.sin(a) * 66, 9, '#ffffff')
      }
      x.scale(b, b)
      disc(0, 5, 37, '#c97a00')
      disc(0, 0, 37, '#ffb81f')
      disc(0, 0, 29, '#ffe26a')
      x.scale(Math.max(0.25, Math.abs(k)), 1)
      x.scale(0.75, 0.75)
      x.lineJoin = 'round'
      starPath(x, 24)
      x.fillStyle = x.strokeStyle = '#ffffff'
      x.lineWidth = 7
      x.stroke()
      x.fill()
      x.restore()
    }
    const ice = this.ice > 0 && (this.ice > 1 || Math.sin(clock * 24) > 0) ? 1 : 0,
      threat = Math.max(this.hunt, clamp(1 - (this.sea - p.y - 90) / 430, 0, 1))
    if (this.sea < this.cam + H + 140 && !ice)
      peril(
        this.sea,
        -60,
        W + 120,
        this.cam + H * 2.2,
        clock,
        this.turn < 0.5 ? worlds[this.from] : this.w,
        threat,
        p.x,
      )
    else if (this.sea < this.cam + H + 120)
      sea(
        x,
        this.sea,
        -60,
        W + 120,
        this.cam + H * 2.2,
        ice,
        clock * (1 + Math.min(6, this.stage) * 0.08),
        1 + this.hunt * 0.8,
        this.turn < 0.5 ? worlds[this.from] : this.w,
      )
    if (state === 'play')
      for (const q of this.words) {
        const k = Math.min(1, q.t * 9)
        x.globalAlpha = 1 - q.t ** 3
        if (q.draw) {
          const z = k + 0.3 * Math.sin(k * Math.PI)
          x.save()
          q.ride ? x.translate(clamp(p.x, 90, 510), p.y - 70) : x.translate(q.x, q.y - q.t * 44)
          x.scale(z, z)
          q.draw(q.t)
          x.restore()
        } else {
          const z = (q.big ? 32 : 22) * (k + 0.3 * Math.sin(k * Math.PI))
          x.font = face(z)
          const w = Math.min(285, x.measureText(q.s).width / 2 + 12)
          text(q.s, clamp(q.x, w, W - w), q.y - q.t * 44, z, q.color)
        }
      }
    x.globalAlpha = 1
    x.restore()
    if (this.frost > 0) {
      x.fillStyle = '#e4f8ff'
      x.globalAlpha = this.frost * 0.35
      for (const e of [0, 1])
        for (let i = 0; i < 12; i++) {
          const y = (i * H) / 11,
            l = 16 + ((i * 47) % 5) * 6
          x.beginPath()
          x.moveTo(e * W, y - H / 20)
          x.lineTo(e ? W - l : l, y + ((i % 3) - 1) * 16)
          x.lineTo(e * W, y + H / 20)
          x.fill()
        }
      x.globalAlpha = 1
    }
    for (const q of this.orbs)
      if (q.t > 0) {
        const t = q.t * q.t * (3 - 2 * q.t),
          u = 1 - t,
          px = u * u * q.x + 2 * u * t * (q.x + q.bx) + t * t * q.tx,
          py = u * u * q.y + 2 * u * t * (q.y + q.by) + t * t * q.ty,
          z = (q.pip < 0 ? 6 : 11) * (1 - t * 0.35)
        glow(x, px, py, z * 4, q.color, 0.7)
        disc(px, py, z, q.color)
      }
    if (this.banner && state === 'play') {
      const t = this.banner.t,
        k = Math.min(1, t * 7),
        z = (k + 0.35 * Math.sin(k * Math.PI)) * (t > 0.8 ? 1 + (t - 0.8) * 2 : 1) * 2.5
      x.globalAlpha = Math.min(1, (1 - t) * 5)
      glow(x, 300, H * 0.27, 170 * k, '#ffffff', 0.7)
      x.save()
      x.translate(300, H * 0.27)
      x.rotate(clock * 0.5)
      x.fillStyle = '#ffdf3d'
      for (let i = 0; i < 12; i++) {
        x.rotate(TAU / 12)
        x.beginPath()
        x.moveTo(-9, 70 * k)
        x.lineTo(9, 70 * k)
        x.lineTo(0, (i % 2 ? 104 : 122) * k)
        x.fill()
      }
      x.restore()
      x.save()
      x.translate(300, H * 0.27)
      x.scale(z, z)
      hero(
        {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          squash: 0.5 * Math.exp(-6 * t) * Math.cos(26 * t),
          t: 0.12 * Math.sin(clock * 5),
          drag: 0,
          lx: 0,
          ly: 0,
        },
        { wing: this.banner.ball, hat: hats[0] },
      )
      x.restore()
      x.globalAlpha = 1
    }
  },
})
