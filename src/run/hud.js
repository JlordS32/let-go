Object.assign(swing, {
  hud() {
    for (let i = 0; i < Math.max(3, this.safe); i++) {
      const on = i < this.safe,
        k =
          1 +
          (i === this.safe - 1 || i === this.safe ? this.beatHp * 0.5 : 0) +
          (this.safe === 1 && on ? 0.08 * Math.sin(clock * 8) : 0)
      x.save()
      x.translate(46 + i * 36, 114)
      x.scale(k, k)
      if (on) {
        heart('#ffffff', 16.5)
        heart('#ff4f7d', 12.5)
      } else heart('#1c206055', 14)
      x.restore()
    }
    const y = PIPY
    for (let i = 0; i < COMET; i++) {
      const on = this.comet > 0 || i < this.run % COMET,
        u = pipX(i)
      if (!on) {
        disc(u, y, 4, '#ffffff66')
        continue
      }
      glow(x, u, y, 20 + this.pips[i] * 24, '#ffdf3d', 0.6)
      x.save()
      x.translate(u, y)
      paper(x, 11 + this.pips[i] * 9, 'plain', on, '#ffdf3d', false)
      x.restore()
    }
    for (let i = 0; i < this.nitros % TRIO; i++) {
      x.save()
      x.translate(pipX(COMET) + 8 + i * 24, y)
      poly('#ff7a3c', -8, 7, 8, 7, 10, -3, 5, -1, 1, -15, -4, -4, -9, -3)
      disc(0, 4, 8.5, '#ff7a3c')
      disc(0, 6, 4.6, '#ffdf3d')
      x.restore()
    }
    const left = (t, u, v, z, c = '#ffffff', al = 'left') => {
      x.textAlign = al
      x.textBaseline = 'middle'
      x.font = face(z, 700)
      x.fillStyle = 'rgba(28,32,96,.28)'
      x.fillText(t, u, v + z * 0.07)
      x.fillStyle = c
      x.fillText(t, u, v)
    }
    if (this.run > 1)
      left(
        this.run,
        pipX(COMET) + 4 + (this.nitros % TRIO) * 24,
        y + 1,
        28 + this.heat * 5,
        HEAT[Math.max(1, this.lvl)],
      )
    if (this.chests) {
      const k = 1 + this.chestPop * 0.9 * Math.abs(Math.cos(this.chestPop * 9))
      x.save()
      x.translate(548, 200)
      x.scale(k * 0.33, k * 0.33)
      crate(0, 0, Math.max(...this.boxes))
      x.restore()
      if (this.chests > 1) left(this.chests, 520, 201, 27, '#ffffff', 'right')
    }
    if (this.spill) {
      const { n, t } = this.spill
      x.globalAlpha = 1 - t
      for (let i = 0; i < n; i++) {
        x.save()
        x.translate(pipX(i) + (i - 2) * t * 14, y - 40 * t + 190 * t * t)
        x.rotate((i - 2) * t * 2)
        paper(x, 11, 'plain', false, '#c3cfff', false)
        x.restore()
      }
      x.globalAlpha = 1
    }
    {
      const n = earned(),
        k = 1 + this.comboPop * 0.16
      left(n, 570, 122, 40 * k, '#ffffff', 'right')
      const w = x.measureText(n).width
      x.save()
      x.translate(570 - w - 22, 121)
      x.rotate(this.comboPop * 0.7)
      x.scale(k, k)
      paper(x, 13, 'plain', true, looks.plain, false)
      x.restore()
    }
    if (this.combo > 1) left('Combo ' + this.combo, 570, 158, 22 + this.comboPop * 4, '#8fe6ff', 'right')
    if (this.fell) {
      const { n, t } = this.fell
      x.globalAlpha = 1 - t
      x.save()
      x.translate(570, 158 - 30 * t + 170 * t * t)
      x.rotate(t * 0.5)
      left('Combo ' + n, 0, 0, 24, '#ff8f7a', 'right')
      x.restore()
      x.globalAlpha = 1
    }
    if (this.warn > 0 && this.ice <= 0) {
      x.lineCap = x.lineJoin = 'round'
      for (let i = 0; i < 3; i++)
        for (const u of [110, 300, 490]) {
          x.globalAlpha =
            Math.min(1, this.warn * 3) * (0.35 + 0.65 * Math.max(0, Math.sin(clock * 13 - i * 1.1)))
          x.strokeStyle = 'rgba(28,32,96,.35)'
          x.lineWidth = 17
          x.beginPath()
          x.moveTo(u - 26, H - 78 - i * 30)
          x.lineTo(u, H - 102 - i * 30)
          x.lineTo(u + 26, H - 78 - i * 30)
          x.stroke()
          x.strokeStyle = '#ffffff'
          x.lineWidth = 10
          x.stroke()
        }
      x.globalAlpha = 1
    }
    const n = worlds[this.stage + 1],
      a = this.w.at,
      f = n ? clamp((this.score - a) / (n.at - a), 0, 1) : 1,
      X = 258,
      wide = 214,
      Y = Math.max(44, notch + 26)
    box('#1c206048', X, Y - 9, wide, 18, 9)
    if (f > 0) box('#ffffff', X + 3, Y - 6, Math.max(12, (wide - 6) * f), 12, 6)
    if (n && this.half !== this.stage && this.score < middle(this.stage)) {
      const u = X + (wide * (middle(this.stage) - a)) / (n.at - a)
      if (chestAhead(this.stage)) {
        x.save()
        x.translate(u, Y + 5)
        x.scale(0.26, 0.26)
        crate(0, 0, 0)
        x.restore()
      } else disc(u, Y, 4, '#ffdf3d')
    }
    if (n) {
      disc(X + wide + 2, Y, 17, '#ffffff')
      disc(X + wide + 2, Y, 13.5, n.sky[1])
      x.save()
      x.translate(X + wide + 2, Y)
      paper(x, 6.5, 'plain', true, '#ffffff', false)
      x.restore()
    }
    const foe = faced(),
      ahead = foe ? this.begin + foe.at : 0
    if (foe && ahead > a && (!n || ahead < n.at)) {
      x.save()
      x.translate(X + 8 + (wide - 26) * (n ? (ahead - a) / (n.at - a) : 1), Y)
      x.scale(0.72, 0.72)
      mug(foe, false, -1)
      x.restore()
    }
    const q = this.quest
    if (q && !(q.done && q.t > 1.2)) {
      const v = q.k === 'row' ? Math.max(q.v, Math.min(q.n, this.run)) : q.v,
        k = 1 + q.pop * 0.2 + (q.done ? 0.35 * Math.sin(Math.min(1, q.t * 3) * Math.PI) : 0)
      x.save()
      x.translate(X + wide / 2, Y + 52)
      x.scale(k, k)
      x.globalAlpha = q.done ? clamp((1.2 - q.t) * 4, 0, 1) : 1
      disc(0, 0, 25, '#1c206066')
      x.lineCap = 'round'
      x.lineWidth = 6
      x.strokeStyle = '#ffffff40'
      x.beginPath()
      x.arc(0, 0, 25, 0, TAU)
      x.stroke()
      if (v) {
        x.strokeStyle = '#ffdf3d'
        x.beginPath()
        x.arc(0, 0, 25, -TAU / 4, -TAU / 4 + TAU * Math.min(1, v / q.n))
        x.stroke()
      }
      if (q.done) {
        disc(0, 0, 23, '#ffdf3d')
        ln(6, '#1c2060', -10, 1, -3, 8, 10, -7)
      } else crest[q.k]()
      x.restore()
    }
    Object.keys(this.on).forEach((k, i) => {
      const q = GIFTS[k],
        f = this.on[k] / q.t,
        u = 52 + i * 52,
        v = y + 50
      x.save()
      x.translate(u, v)
      disc(0, 0, 21, '#ffffff')
      disc(0, 0, 18, q.color)
      x.scale(0.8, 0.8)
      x.strokeStyle = x.fillStyle = '#ffffff'
      x.lineCap = x.lineJoin = 'round'
      q.icon()
      x.restore()
      x.strokeStyle = '#ffdf3d'
      x.lineWidth = 5
      x.beginPath()
      x.arc(u, v, 21, -TAU / 4, -TAU / 4 + TAU * f)
      x.stroke()
    })
  },
})
