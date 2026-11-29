import { Navigate, Route, Routes } from 'react-router'
import SkyLayout from './components/layout/SkyLayout.jsx'
import PageLayout from './components/layout/PageLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import GamePage from './pages/GamePage.jsx'
import HowToPlayPage from './pages/HowToPlayPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<SkyLayout />}>
        <Route index element={<HomePage />} />
        <Route element={<PageLayout />}>
          <Route path="jugar" element={<GamePage />} />
          <Route path="como-jugar" element={<HowToPlayPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
