import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function DashboardPage() {
  const [roadmaps, setRoadmaps] = useState([])
  const [attempts, setAttempts] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/roadmaps'),
      api.get('/quizzes/my-attempts'),
    ]).then(([r, a]) => {
      setRoadmaps(r.data)
      setAttempts(a.data)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length)
    : 0

  const stats = [
    { label: 'Quizzes taken',    value: attempts.length,                          sub: `Avg score ${avgScore}%` },
    { label: 'Best score',       value: attempts.length ? Math.max(...attempts.map(a => a.score)) + '%' : '—', sub: 'All time' },
    { label: 'Roadmaps started', value: roadmaps.filter(r => r.percentComplete > 0).length, sub: `of ${roadmaps.length} total` },
    { label: 'Auto-submitted',   value: attempts.filter(a => a.autoSubmitted).length, sub: 'Ran out of time' },
  ]

  if (loading) return <div className="text-gray-400 text-sm">Loading dashboard…</div>

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-xl font-medium text-gray-900">Welcome to PlacementPrep 👋</h1>
        <p className="text-sm text-gray-500 mt-0.5">CSE · Semester 6</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="card">
            <p className="text-xs text-gray-500 mb-2">{s.label}</p>
            <p className="text-2xl font-medium text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-900">Preparation progress</h2>
            <Link to="/roadmaps" className="text-xs text-navy-700 hover:underline">View roadmaps →</Link>
          </div>
          {roadmaps.length === 0 && <p className="text-sm text-gray-400">No roadmaps found.</p>}
          <div className="space-y-3">
            {roadmaps.slice(0, 5).map(r => (
              <div key={r.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-600 w-28 flex-shrink-0 truncate">{r.title}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full bg-navy-700 rounded-full transition-all" style={{ width: `${r.percentComplete}%` }} />
                </div>
                <span className="text-xs text-gray-400 w-8 text-right">{r.percentComplete}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-900">Recent quiz attempts</h2>
            <Link to="/quiz" className="text-xs text-navy-700 hover:underline">Take a quiz →</Link>
          </div>
          {attempts.length === 0 && <p className="text-sm text-gray-400">No attempts yet. Start a quiz!</p>}
          <div className="space-y-2">
            {attempts.slice(0, 5).map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm text-gray-800">{a.quiz?.title}</p>
                  <p className="text-xs text-gray-400">{a.quiz?.topic} · {new Date(a.completed_at).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`tag ${a.score >= 60 ? 'tag-green' : 'tag-red'}`}>{a.score}%</span>
                  {a.auto_submitted && <span className="tag tag-amber">auto</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
