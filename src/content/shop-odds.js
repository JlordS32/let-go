const RAINBOW = ['#ff4f6d', '#ff8a2e', '#ffd93d', '#3fdc7a', '#38c6ff', '#5f7bff', '#c15cff']

const RARE = [
  { name: 'Common', c: '#8ea2e6', d: '#6f84d0', odds: 60, back: 30 },
  { name: 'Rare', c: '#38a5ff', d: '#1d84e0', odds: 27, back: 60 },
  { name: 'Epic', c: '#a85cff', d: '#8238dd', odds: 10, back: 150 },
  { name: 'Legendary', c: '#ff9a1f', d: '#ea6a00', odds: 2.9, back: 400 },
  {
    name: 'Mythic',
    get c() {
      const t = clock * 1.4,
        i = Math.floor(t)
      return hexMix(RAINBOW[i % 7], RAINBOW[(i + 1) % 7], t - i)
    },
    d: '#2a1a78',
    odds: 0.1,
    back: 2500,
  },
]

const PULL = 200,
  TEN = 1800,
  EPIC = 10,
  LEGEND = 50
