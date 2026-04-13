import { useEffect, useState } from 'react'
import api from '../utils/api'

const EMPTY = {
  personal_info: { name: '', email: '', phone: '', linkedin: '', github: '', location: '' },
  education: [{ institution: '', degree: '', branch: '', startYear: 2022, endYear: 2026, cgpa: '' }],
  skills: { languages: '', frameworks: '', tools: '', databases: '' },
  projects: [{ title: '', description: '', techStack: '', link: '' }],
  experience: [],
  certifications: [],
}

export default function ResumePage() {
  const [data, setData]     = useState(EMPTY)
  const [ats, setAts]       = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved]   = useState(false)

  useEffect(() => {
    api.get('/resume').then(r => {
      if (r.data.user_id) {
        const d = r.data
        setData({
          ...d,
          skills: {
            languages:  (d.skills?.languages  || []).join(', '),
            frameworks: (d.skills?.frameworks || []).join(', '),
            tools:      (d.skills?.tools      || []).join(', '),
            databases:  (d.skills?.databases  || []).join(', '),
          },
        })
        if (d.ats_score !== null) setAts({ score: d.ats_score, breakdown: d.ats_breakdown })
      }
    }).catch(() => {})
  }, [])

  const setPI    = (key, val) => setData(d => ({ ...d, personal_info: { ...d.personal_info, [key]: val } }))
  const setSkill = (key, val) => setData(d => ({ ...d, skills: { ...d.skills, [key]: val } }))
  const setProj  = (i, key, val) => setData(d => {
    const projects = [...d.projects]
    projects[i] = { ...projects[i], [key]: val }
    return { ...d, projects }
  })

  const handleSave = async () => {
    setSaving(true)
    const payload = {
      ...data,
      skills: {
        languages:  data.skills.languages.split(',').map(s => s.trim()).filter(Boolean),
        frameworks: data.skills.frameworks.split(',').map(s => s.trim()).filter(Boolean),
        tools:      data.skills.tools.split(',').map(s => s.trim()).filter(Boolean),
        databases:  data.skills.databases.split(',').map(s => s.trim()).filter(Boolean),
      },
      projects: data.projects.map(p => ({
        ...p, techStack: typeof p.techStack === 'string' ? p.techStack.split(',').map(s => s.trim()).filter(Boolean) : p.techStack,
      })),
    }
    try {
      const r = await api.put('/resume', payload)
      if (r.data.ats_score !== null) setAts({ score: r.data.ats_score, breakdown: r.data.ats_breakdown })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } finally {
      setSaving(false)
    }
  }

  const pi = data.personal_info

  return (
    <div className="max-w-5xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-medium text-gray-900">Resume Builder</h1>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? 'Saving…' : saved ? '✓ Saved' : 'Save & Score'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="card space-y-3">
            <h2 className="text-sm font-medium text-gray-900">Personal info</h2>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs text-gray-500 mb-1">Full name</label>
                <input className="input" value={pi.name} onChange={e => setPI('name', e.target.value)} /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Email</label>
                <input className="input" value={pi.email} onChange={e => setPI('email', e.target.value)} /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Phone</label>
                <input className="input" value={pi.phone} onChange={e => setPI('phone', e.target.value)} /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Location</label>
                <input className="input" value={pi.location} onChange={e => setPI('location', e.target.value)} /></div>
              <div><label className="block text-xs text-gray-500 mb-1">LinkedIn</label>
                <input className="input" value={pi.linkedin} onChange={e => setPI('linkedin', e.target.value)} /></div>
              <div><label className="block text-xs text-gray-500 mb-1">GitHub</label>
                <input className="input" value={pi.github} onChange={e => setPI('github', e.target.value)} /></div>
            </div>
          </div>

          <div className="card space-y-3">
            <h2 className="text-sm font-medium text-gray-900">Skills <span className="text-xs text-gray-400">(comma-separated)</span></h2>
            {['languages','frameworks','tools','databases'].map(k => (
              <div key={k}><label className="block text-xs text-gray-500 mb-1 capitalize">{k}</label>
                <input className="input" value={data.skills[k]} onChange={e => setSkill(k, e.target.value)} placeholder={k === 'languages' ? 'Java, Python, C++' : ''} /></div>
            ))}
          </div>

          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-gray-900">Projects</h2>
              <button className="text-xs text-navy-700 hover:underline"
                onClick={() => setData(d => ({ ...d, projects: [...d.projects, { title: '', description: '', techStack: '', link: '' }] }))}>
                + Add project
              </button>
            </div>
            {data.projects.map((p, i) => (
              <div key={i} className="space-y-2 border-t pt-4 first:border-0 first:pt-0">
                <input className="input font-medium" placeholder="Project title" value={p.title} onChange={e => setProj(i,'title',e.target.value)} />
                <textarea className="input h-20 resize-none text-xs" placeholder="Brief description" value={p.description} onChange={e => setProj(i,'description',e.target.value)} />
                <input className="input text-xs" placeholder="Tech stack (comma-separated)" value={p.techStack} onChange={e => setProj(i,'techStack',e.target.value)} />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {ats && (
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-gray-900">ATS Score</h2>
                <span className={`text-2xl font-medium ${ats.score >= 70 ? 'text-green-600' : ats.score >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                  {ats.score}<span className="text-sm text-gray-400">/100</span>
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                <div className={`h-full rounded-full transition-all ${ats.score >= 70 ? 'bg-green-500' : ats.score >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${ats.score}%` }} />
              </div>
            </div>
          )}

          <div className="card font-sans text-xs leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
            <div className="border-b-2 border-gray-900 pb-2 mb-3">
              <p className="text-lg font-bold text-gray-900">{pi.name || 'Your Name'}</p>
              <p className="text-gray-600">{[pi.email, pi.phone, pi.location].filter(Boolean).join(' · ')}</p>
              <p className="text-gray-600">{[pi.linkedin, pi.github].filter(Boolean).join(' · ')}</p>
            </div>
            {(data.skills.languages || data.skills.frameworks) && (
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 mb-1">Technical Skills</p>
                {data.skills.languages  && <p><strong>Languages:</strong> {data.skills.languages}</p>}
                {data.skills.frameworks && <p><strong>Frameworks:</strong> {data.skills.frameworks}</p>}
                {data.skills.tools      && <p><strong>Tools:</strong> {data.skills.tools}</p>}
                {data.skills.databases  && <p><strong>Databases:</strong> {data.skills.databases}</p>}
              </div>
            )}
            {data.projects.some(p => p.title) && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 mb-2">Projects</p>
                {data.projects.filter(p => p.title).map((p, i) => (
                  <div key={i} className="mb-2">
                    <p className="font-bold">{p.title} {p.techStack && <span className="font-normal text-gray-500">— {p.techStack}</span>}</p>
                    <p className="text-gray-700">{p.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
