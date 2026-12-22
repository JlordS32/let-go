Object.assign(views, {
  goal(box) {
    for (const [w, name] of [
      ['day', 'Daily'],
      ['week', 'Weekly'],
    ]) {
      const l = mem[w].list,
        n = l.filter((q) => q.done).length,
        h = make('div', null, 'sect'),
        f = make('div', null, 'prize')
      h.append(make('strong', name), make('small', timeLeft(w)))
      box.append(h)
      l.forEach((q, i) => box.append(task(q, PAY[w][i])))
      f.innerHTML = chestPic(w === 'day' ? 0 : 1)
      f.append(
        make(
          'span',
          n === 3
            ? 'All done, chest won'
            : w === 'day'
              ? 'Finish all three for a chest and three more'
              : 'Finish all three for 3 chests',
        ),
      )
      box.append(f)
    }
  },
})
