/** Adds one contour line of a height field to the current path, using marching squares. `field` has cols + 1 values per row. */
export function traceContour(
  ctx: CanvasRenderingContext2D,
  field: Float32Array,
  cols: number,
  rows: number,
  cell: number,
  level: number
) {
  const stride = cols + 1
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * stride + i
      const a = field[k] // top left
      const b = field[k + 1] // top right
      const c = field[k + stride + 1] // bottom right
      const d = field[k + stride] // bottom left
      const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
      if (code === 0 || code === 15) continue
      const x = i * cell
      const y = j * cell
      const topX = x + (cell * (level - a)) / (b - a)
      const rightY = y + (cell * (level - b)) / (c - b)
      const bottomX = x + (cell * (level - d)) / (c - d)
      const leftY = y + (cell * (level - a)) / (d - a)
      switch (code) {
        case 1: case 14: ctx.moveTo(x, leftY); ctx.lineTo(bottomX, y + cell); break
        case 2: case 13: ctx.moveTo(bottomX, y + cell); ctx.lineTo(x + cell, rightY); break
        case 3: case 12: ctx.moveTo(x, leftY); ctx.lineTo(x + cell, rightY); break
        case 4: case 11: ctx.moveTo(topX, y); ctx.lineTo(x + cell, rightY); break
        case 6: case 9: ctx.moveTo(topX, y); ctx.lineTo(bottomX, y + cell); break
        case 7: case 8: ctx.moveTo(x, leftY); ctx.lineTo(topX, y); break
        case 5: ctx.moveTo(x, leftY); ctx.lineTo(topX, y); ctx.moveTo(bottomX, y + cell); ctx.lineTo(x + cell, rightY); break
        case 10: ctx.moveTo(topX, y); ctx.lineTo(x + cell, rightY); ctx.moveTo(x, leftY); ctx.lineTo(bottomX, y + cell); break
      }
    }
  }
}
