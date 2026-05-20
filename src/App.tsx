import { Routes, Route } from 'react-router-dom'
import Layout from './components/common/Layout'
import LivePage from './pages/LivePage'
import RankingPage from './pages/RankingPage'
import StatsPage from './pages/StatsPage'
import SchedulePage from './pages/SchedulePage'
import FanPage from './pages/FanPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LivePage />} />
        <Route path="/ranking" element={<RankingPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/fan" element={<FanPage />} />
      </Route>
    </Routes>
  )
}
