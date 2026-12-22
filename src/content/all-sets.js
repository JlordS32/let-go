const PIECES = { wing: 'ball', trail: 'trail', aura: 'aura', rim: 'rim', hat: 'hat' }

const piecesOf = (q) =>
  Object.entries(PIECES)
    .filter(([, p]) => q[p])
    .map(([k, p]) => ({ k, q: q[p] }))

for (const q of sets) {
  for (const [p, o] of Object.entries(SET_PIECES[q.id])) q[p] = { id: q.id, ...o }
  for (const o of piecesOf(q)) {
    o.q.set = q.id
    o.q.rare = q.mythic ? 4 : 3
    o.q.need = o.k === 'wing' ? ['egg', 1] : q.mythic ? ['with', q.id] : ['pull', 1]
  }
}

const fromSets = (p) => sets.map((q) => q[p]).filter(Boolean)
