import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function WikiPage() {
  const [entries, setEntries]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter]     = useState({ company: '', type: '' })
  const [form, setForm] = useState({ company: '', role: '', year: new Date().getFullYear(), type: 'on-campus', outcome: 'selected', rounds: 2, content: '', tags: '' })
  const [submitting, setSubmitting] = useState(false)

  const fetchEntries = () => {
    setLoading(true)
    api.get('/wiki', { params: filter }).then(r => setEntries(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { fetchEntries() }, [filter.type])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post('/wiki', { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) })
      setShowForm(false)
      fetchEntries()
    } finally {
      setSubmitting(false)
    }
  }

  const outcomeTag = (o) => o === 'selected' ? 'tag-green' : o === 'rejected' ? 'tag-red' : 'tag-amber'

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-gray-900">Interview Wiki</h1>
          <p className="text-sm text-gray-500 mt-0.5">Community-contributed company interview experiences</p>
        </div>
        <button onClick={() => setShowForm(v => !v)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Share experience'}
        </button>
      </div>

      {showForm && (
        <div className="card border-navy-700 border">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Share your experience</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs text-gray-500 mb-1">Company</label>
                <input className="input" required value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="e.g. TCS, Infosys" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Role</label>
                <input className="input" required value={form.role} onChange={e => setForm({...form, role: e.target.value})} placeholder="e.g. Software Engineer" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="block text-xs text-gray-500 mb-1">Type</label>
                <select className="input" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  <option value="on-campus">On-campus</option>
                  <option value="off-campus">Off-campus</option>
                  <option value="referral">Referral</option>
                </select></div>
              <div><label className="block text-xs text-gray-500 mb-1">Outcome</label>
                <select className="input" value={form.outcome} onChange={e => setForm({...form, outcome: e.target.value})}>
                  <option value="selected">Selected</option>
                  <option value="rejected">Rejected</option>
                  <option value="pending">Pending</option>
                </select></div>
              <div><label className="block text-xs text-gray-500 mb-1">Rounds</label>
                <input type="number" min="1" max="10" className="input" value={form.rounds} onChange={e => setForm({...form, rounds: Number(e.target.value)})} /></div>
            </div>
            <div><label className="block text-xs text-gray-500 mb-1">Experience</label>
              <textarea className="input h-28 resize-none" required value={form.content} onChange={e => setForm({...form, content: e.target.value})} placeholder="Describe the rounds, questions asked, tips..." /></div>
            <div><label className="block text-xs text-gray-500 mb-1">Tags (comma-separated)</label>
              <input className="input" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="DSA, SQL, HR" /></div>
            <button type="submit" disabled={submitting} className="btn-primary">{submitting ? 'Posting…' : 'Post experience'}</button>
          </form>
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        {['', 'on-campus', 'off-campus', 'referral'].map(t => (
          <button key={t} onClick={() => setFilter(f => ({ ...f, type: t }))}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors
              ${filter.type === t ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
            {t || 'All'}
          </button>
        ))}
      </div>

      {loading ? <p className="text-sm text-gray-400">Loading…</p> : (
        <div className="space-y-3">
          {entries.length === 0 && <p className="text-sm text-gray-400">No entries yet. Be the first to share!</p>}
          {entries.map(e => (
            <div key={e.id} className="card hover:border-navy-300 transition-colors">
              <div className="flex items-start justify-between gap-3 mb-1">
                <div className="flex items-center gap-2">
                  <span className="bg-navy-50 text-navy-800 font-medium text-xs px-2 py-1 rounded">{e.company}</span>
                  <span className="text-sm font-medium text-gray-800">{e.role}</span>
                  <span className={`tag ${outcomeTag(e.outcome)} capitalize`}>{e.outcome}</span>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{new Date(e.created_at).toLocaleDateString()}</span>
              </div>
              <p className="text-xs text-gray-500 mb-2">{e.author?.name || 'Anonymous'} · {e.rounds} round{e.rounds > 1 ? 's' : ''}</p>
              <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">{e.content}</p>
              {e.tags?.length > 0 && (
                <div className="flex gap-1.5 flex-wrap mt-3">
                  {e.tags.map(t => <span key={t} className="tag tag-blue">{t}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
