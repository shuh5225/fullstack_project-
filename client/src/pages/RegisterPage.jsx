import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', semester: '7', branch: 'CSE' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register({ ...form, semester: Number(form.semester) })
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-800 mb-4">
            <span className="text-white font-medium text-lg">PP</span>
          </div>
          <h1 className="text-xl font-medium text-gray-900">Create your account</h1>
        </div>

        <div className="card">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Full name</label>
              <input className="input" required placeholder="Arjun Kumar" value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Email</label>
              <input type="email" className="input" required placeholder="you@college.edu" value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Password</label>
              <input type="password" className="input" required minLength={6} placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1.5">Branch</label>
                <select className="input" value={form.branch} onChange={e => set('branch', e.target.value)}>
                  {['CSE','IT','ECE','EEE','MECH','CIVIL'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5">Semester</label>
                <select className="input" value={form.semester} onChange={e => set('semester', e.target.value)}>
                  {[5,6,7,8].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Role</label>
              <div className="flex gap-3">
                {['student','admin'].map(r => (
                  <label key={r} className={`flex-1 border rounded-lg px-3 py-2.5 text-sm text-center cursor-pointer transition-colors capitalize
                    ${form.role === r ? 'border-navy-700 bg-navy-50 text-navy-800 font-medium' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                    <input type="radio" name="role" value={r} className="sr-only" checked={form.role === r} onChange={() => set('role', r)} />
                    {r}
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-navy-700 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
