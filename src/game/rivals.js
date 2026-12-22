const RIVALS = [
  ['cat', 'Biscuit', 150],
  ['frog', 'Hopper', 320],
  ['orange', 'Zest', 550],
  ['bee', 'Buzzy', 850],
  ['tennis', 'Ace', 1200],
  ['pig', 'Truffle', 1700],
  ['cookie', 'Crumbs', 2300],
  ['lady', 'Dot', 3000],
  ['penguin', 'Waddles', 4000],
  ['donut', 'Sprinkle', 5200],
  ['bear', 'Marlo', 6800],
  ['basket', 'Dunk', 8800],
  ['cactus', 'Spike', 11200],
  ['robot', 'Bolt', 14000],
  ['bubble', 'Fizz', 17500],
  ['ninja', 'Shade', 21500],
  ['pumpkin', 'Jack', 26000],
  ['thunder', 'Storm', 31000],
  ['lava', 'Ember', 37000],
  ['puffer', 'Prickle', 43500],
  ['unicorn', 'Comet', 50500],
  ['sun', 'Sol', 58000],
  ['galaxy', 'Nebula', 66500],
  ['celestia', 'The Legend', 80000],
].map(([id, name, at], i) => ({ q: wings.find((w) => w.id === id), name, at, pay: 10 + i * 5 }))

const beaten = () => clamp(mem.rival || 0, 0, RIVALS.length)

const rivalNow = () => RIVALS[beaten()]

const faced = () => (twist || G.second ? null : rivalNow())

const mug = (q, sad, look = 0) =>
  hero({ ...pose(0, 0), rim: 1, lx: look, ly: sad ? 1 : 0, scared: sad }, { wing: q.q, hat: hats[0] })

Object.assign(swing, {
  duel(d) {
    if (this.loser && (this.loser.t += d) > 1.6) this.loser = null
    const q = faced()
    if (!q || climbed() < q.at) return
    mem.rival = beaten() + 1
    soon()
    track('rival.beaten', { name: q.name, at: q.at })
    this.paid += q.pay
    this.wins.push(q)
    this.loser = { q, y: -(this.begin + q.at) * 10, t: 0 }
    this.say('Passed ' + q.name + '!', true, '#ffdf3d')
    this.rays = Math.max(this.rays, 0.8)
    this.orb(this.p.x, this.p.y, Math.min(10, 3 + this.wins.length), '#ffd21f')
    burst(530, this.loser.y - 24, 18, q.q.a, 460, 10)
    ring(530, this.loser.y - 24, 34, '#ffffff')
    climb5(5, 5, 0.2)
    buzz([20, 30, 50])
  },
  rival() {
    const l = this.loser
    if (l) {
      x.save()
      x.globalAlpha = clamp((1.6 - l.t) * 3, 0, 1)
      x.translate(530 - l.t * 60, l.y - 24 - 260 * l.t + 620 * l.t * l.t)
      x.rotate(-l.t * 5)
      x.scale(1.25, 1.25)
      mug(l.q, true)
      x.restore()
    }
    const q = faced()
    if (!q || state === 'ready') return
    const y = -(this.begin + q.at) * 10
    if (y < this.cam - 60 || y > this.cam + H + 60) return
    x.save()
    x.globalAlpha = clamp((y - this.cam - 90) / 130, 0.12, 1)
    ln(5, '#ffffff', 0, y, W, y)
    for (let u = 0; u < 30; u++) if (u % 2) box('#1c2060', u * 20, y - 2.5, 20, 5, 0)
    x.globalAlpha = clamp((y - this.cam - 250) / 60, 0, 1)
    x.translate(530, y - 24 - Math.abs(Math.sin(clock * 4)) * 8)
    x.scale(1.25, 1.25)
    mug(q, false, -1)
    x.restore()
    x.save()
    x.globalAlpha = clamp((y - this.cam - 215) / 60, 0, 1)
    tag(q.name, 530 - Math.max(0, x.measureText(q.name).width / 2 - 20), y + 26)
    x.restore()
  },
})
