// Ciudad pixelada para el pie del menú (como la portada del diseño).
// Se calcula una sola vez, fuera del componente, con un generador pseudoaleatorio
// con semilla fija: así siempre se dibuja la misma ciudad y el render queda puro.
const WIDTH = 240
const HEIGHT = 64

function createSkyline() {
  let seed = 11
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  const buildings = []
  const windows = []
  let x = 0

  while (x < WIDTH) {
    const width = 8 + Math.floor(random() * 10)
    const height = 16 + Math.floor(random() * 42)
    const top = HEIGHT - height
    buildings.push({ id: `b-${x}`, x, y: top, width, height, dark: random() > 0.5 })

    for (let wy = top + 3; wy < HEIGHT - 3; wy += 4) {
      for (let wx = x + 2; wx < x + width - 2; wx += 3) {
        if (random() > 0.3) {
          windows.push({ id: `w-${wx}-${wy}`, x: wx, y: wy, lit: random() > 0.35 })
        }
      }
    }
    x += width + (random() > 0.7 ? 1 : 0)
  }

  return { buildings, windows }
}

const SKYLINE = createSkyline()

export default function Skyline({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {SKYLINE.buildings.map((building) => (
        <rect
          key={building.id}
          x={building.x}
          y={building.y}
          width={building.width}
          height={building.height}
          fill={building.dark ? '#211b30' : '#2c2442'}
        />
      ))}
      {SKYLINE.windows.map((buildingWindow) => (
        <rect
          key={buildingWindow.id}
          x={buildingWindow.x}
          y={buildingWindow.y}
          width="1"
          height="2"
          fill={buildingWindow.lit ? '#cdbcf5' : '#4a3f6b'}
        />
      ))}
    </svg>
  )
}
