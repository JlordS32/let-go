const PENTA = [0, 2, 4, 7, 9]

const step5 = (n) => 261.63 * 2 ** (Math.floor(n / 5) + PENTA[((n % 5) + 5) % 5] / 12)

const chime = (f, v, at = 0, d = 0.45) => {
  tone(f, f, d, 'triangle', v * 0.3, at)
  tone(f * 2, f * 2, d * 0.65, 'sine', v * 0.08, at)
}

const chord = (f, v, at = 0) => tone(f, f, 1.5, 'triangle', v * 0.35, at)

const thud = (k, v, at = 0) => {
  tone(120 * k, 42 * k, 0.4 / k, 'sine', v * 0.4, at)
}

const run5 = (from, count, v, every = 1) => {
  for (let i = 0; i < count; i++) chime(step5(from + i), v * (0.75 + (0.25 * i) / count), i * 0.09 * every)
}
