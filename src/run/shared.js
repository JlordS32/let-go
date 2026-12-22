const PIPY = 150,
  pipX = (i) => 44 + i * 27,
  EARLY = '#6fe8ff',
  LATE = '#ff7a6b',
  G = swing,
  buzz = (p) => {
    if (mem.set.buzz)
      try {
        navigator.vibrate?.(p)
      } catch {}
  }
