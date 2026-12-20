// All distances are whole metres. A row has gaps only between neighbours.
export function fit(span, unit, gap) {
  if (![span, unit, gap].every(Number.isSafeInteger) ||
      span < 0 || unit <= 0 || gap < 0 || !Number.isSafeInteger(span + gap) ||
      !Number.isSafeInteger(unit + gap)) throw new RangeError('Invalid dimensions')
  return Math.floor((span + gap) / (unit + gap))
}

export function compare(gap = 2) {
  const pad = [48 - 2 * 3, 36 - 2 * 3]
  return [[8, 20], [20, 8]].map(([width, depth], i) => {
    const columns = fit(pad[0], width, gap)
    const rows = fit(pad[1], depth, gap)
    const count = columns * rows
    return { plan: i ? 'B' : 'A', width, depth, columns, rows, count,
      footprintM2: count * width * depth }
  })
}
