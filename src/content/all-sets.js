for (const q of sets) {
  q.ball.set = q.trail.set = q.id
  q.ball.need = q.won ? ['egg', 1] : ['set', q.id]
  q.trail.need = q.mythic ? ['with', q.id] : q.won ? ['pull', 1] : ['set', q.id]
  q.ball.rare = q.trail.rare = q.mythic ? 4 : 3
}

const inPlay = sets.filter((q) => MONEY || q.won)
