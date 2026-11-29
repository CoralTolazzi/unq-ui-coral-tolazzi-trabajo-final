// Dibuja un "pixel art" a partir de un patrón de texto: cada caracter es un pixel
// y la paleta dice de qué color pintarlo ('.' o cualquier caracter sin color = transparente).
// Los pixeles seguidos del mismo color se juntan en un solo <rect> para no llenar el DOM.
function toRects(pattern, palette) {
  const rects = []

  pattern.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const code = row[x]
      let width = 1
      while (row[x + width] === code) width++

      if (palette[code]) {
        rects.push({ id: `${x}-${y}`, x, y, width, color: palette[code] })
      }
      x += width
    }
  })

  return rects
}

export default function PixelArt({ art, pixelSize = 4, className = '' }) {
  const { pattern, palette } = art
  const width = pattern[0].length
  const height = pattern.length

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      width={width * pixelSize}
      height={height * pixelSize}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {toRects(pattern, palette).map((rect) => (
        <rect key={rect.id} x={rect.x} y={rect.y} width={rect.width} height="1" fill={rect.color} />
      ))}
    </svg>
  )
}
