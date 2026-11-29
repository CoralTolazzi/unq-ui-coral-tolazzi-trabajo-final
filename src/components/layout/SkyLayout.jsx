import { Outlet } from 'react-router'
import PixelArt from '../pixel/PixelArt.jsx'
import Sparkle from '../pixel/Sparkle.jsx'
import { BIG_CLOUD, SMALL_CLOUD } from '../pixel/patterns.js'
import './layout.css'

// Fondo violeta con nubes y estrellas: lo comparten todas las pantallas
export default function SkyLayout() {
  return (
    <div className="sky">
      <div className="sky__decor" aria-hidden="true">
        <PixelArt art={BIG_CLOUD} pixelSize={6} className="sky__cloud sky__cloud--top-left" />
        <PixelArt art={SMALL_CLOUD} pixelSize={5} className="sky__cloud sky__cloud--top-right" />
        <PixelArt art={SMALL_CLOUD} pixelSize={4} className="sky__cloud sky__cloud--middle-left" />
        <PixelArt art={BIG_CLOUD} pixelSize={6} className="sky__cloud sky__cloud--bottom-right" />
        <Sparkle size={30} className="sky__sparkle sky__sparkle--one" />
        <Sparkle size={20} className="sky__sparkle sky__sparkle--two" />
      </div>
      <Outlet />
    </div>
  )
}
