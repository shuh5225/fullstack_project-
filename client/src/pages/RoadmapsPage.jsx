import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function RoadmapsPage() {
  const [roadmaps, setRoadmaps] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    api.get('/roadmaps').then(r => setRoadmaps(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const ICONS = { DSA: '🧮', DBMS: '🗄️', OS: '⚙️', CN: '🌐', 'System Design': '🏗️' }

  if (loading) return <p className="text-sm text-gray-400">Loading roadmaps…</p>

  return (
    <div className="max-w-4xl space-y-5">
      <div>
        <h1 className="text-xl font-medium text-gray-900">Roadmaps</h1>
        <p className="text-sm text-gray-500 mt-0.5">Step-by-step preparation guides. Track your progress per topic.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roadmaps.map(r => (
          <div key={r.id} className="card hover:border-navy-400 transition-colors cursor-pointer">
            <div className="text-2xl mb-3">{ICONS[r.topic] || '📚'}</div>
            <h2 className="text-sm font-medium text-gray-900 mb-1">{r.title}</h2>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">{r.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>{r.total_steps} steps</span>
              <span className={`font-medium ${r.percentComplete >= 70 ? 'text-green-600' : r.percentComplete >= 30 ? 'text-amber-600' : 'text-red-500'}`}>
                {r.percentComplete}% done
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div className="h-full bg-navy-700 rounded-full" style={{ width: `${r.percentComplete}%` }} />
            </div>
          </div>
        ))}
        {roadmaps.length === 0 && (
          <div className="col-span-3 text-center py-12 text-gray-400 text-sm">
            No roadmaps yet. Seed the database first.
          </div>
        )}
      </div>
    </div>
  )
}
