const setOf = (id) => sets.find((q) => q.id === id)

const worn = (q) => piecesOf(q).filter((o) => pickOf(o.k) === o.q).length

const setOn = () => {
  const l = Object.keys(PIECES)
      .map((k) => pickOf(k).set)
      .filter(Boolean),
    id = l.find((q, i) => l.indexOf(q) < i)
  return id ? setOf(id) : null
}

const setFull = () => {
  const q = setOn()
  return q && worn(q) === piecesOf(q).length ? q : null
}

const dressIn = (q) => {
  for (const o of piecesOf(q)) mem.look[o.k] = o.q.id
  save()
}
