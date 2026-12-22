Object.assign(views, {
  look(box) {
    const g = make('div', null, 'skies')
    worlds.forEach((w, i) => {
      const has = i <= (mem.far || 0),
        b = act(null, () => {
          mem.menu = i
          save()
          showMenu()
          climb5(4, 3, 0.16)
          show('look')
        }),
        c = make('canvas')
      c.width = 180
      c.height = 144
      if (has)
        onto(c.getContext('2d'), () => {
          x.fillStyle = flat(i)
          x.fillRect(0, 0, 180, 144)
          x.translate(90, 116)
          x.scale(1.15, 1.15)
          x.lineCap = x.lineJoin = 'round'
          keepsakes[i]?.draw()
        })
      b.append(c, make('small', has ? w.name : 'Reach ' + w.at))
      b.disabled = !has
      b.setAttribute('aria-pressed', i === (mem.menu || 0))
      g.append(b)
    })
    box.append(g)
  },
})
