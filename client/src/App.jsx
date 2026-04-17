import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import DashboardPage from './pages/DashboardPage'
import RoadmapsPage from './pages/RoadmapsPage'
import QuizPage from './pages/QuizPage'
import WikiPage from './pages/WikiPage'
import ResumePage from './pages/ResumePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="roadmaps" element={<RoadmapsPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="wiki" element={<WikiPage />} />
        <Route path="resume" element={<ResumePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
