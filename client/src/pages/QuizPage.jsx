import { useEffect, useRef, useState } from 'react'
import api from '../utils/api'

function QuizList({ onStart }) {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/quizzes').then(r => setQuizzes(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-sm text-gray-400">Loading quizzes…</p>

  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-xl font-medium text-gray-900">Practice Quiz</h1>
      <p className="text-sm text-gray-500">Timed quizzes with auto-submit on expiry. Results are saved and analysed.</p>
      <div className="grid gap-4">
        {quizzes.map(q => (
          <div key={q.id} className="card flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 text-sm">{q.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{q.topic} · {q.duration_minutes} min</p>
            </div>
            <button onClick={() => onStart(q.id)} className="btn-primary">Start</button>
          </div>
        ))}
        {quizzes.length === 0 && <p className="text-sm text-gray-400">No quizzes available yet. Seed the database first.</p>}
      </div>
    </div>
  )
}

function QuizEngine({ quizId, onFinish }) {
  const [quiz, setQuiz]         = useState(null)
  const [answers, setAnswers]   = useState({})
  const [current, setCurrent]   = useState(0)
  const [secondsLeft, setSecs]  = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const startTimeRef = useRef(Date.now())
  const autoRef      = useRef(false)

  useEffect(() => {
    api.get(`/quizzes/${quizId}/questions`).then(r => {
      setQuiz(r.data)
      setSecs(r.data.durationMinutes * 60)
    })
  }, [quizId])

  useEffect(() => {
    if (secondsLeft === null) return
    if (secondsLeft <= 0) { submitAnswers(true); return }
    const id = setTimeout(() => setSecs(s => s - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])

  const submitAnswers = async (auto = false) => {
    if (submitting || autoRef.current) return
    autoRef.current = true
    setSubmitting(true)
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000)
    const payload = {
      answers: Object.entries(answers).map(([qi, si]) => ({ questionIndex: Number(qi), selectedIndex: si })),
      timeTaken,
      autoSubmitted: auto,
    }
    try {
      const { data } = await api.post(`/quizzes/${quizId}/submit`, payload)
      onFinish(data)
    } catch (err) {
      console.error(err)
      setSubmitting(false)
      autoRef.current = false
    }
  }

  if (!quiz) return <p className="text-sm text-gray-400">Loading questions…</p>

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60
  const timerColor = secondsLeft < 60 ? 'bg-red-50 text-red-600 border-red-200' : 'bg-gray-50 text-gray-700 border-gray-200'
  const q = quiz.questions[current]

  return (
    <div className="max-w-2xl space-y-4">
      <div className="card flex items-center justify-between">
        <div>
          <p className="font-medium text-gray-900 text-sm">{quiz.title}</p>
          <p className="text-xs text-gray-500">Q{current + 1} of {quiz.questions.length}</p>
        </div>
        <div className={`border rounded-lg px-4 py-2 font-mono text-lg font-medium ${timerColor}`}>
          {String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}
        </div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-1">
        <div className="h-full bg-navy-700 rounded-full transition-all" style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }} />
      </div>

      <div className="card space-y-3">
        <p className="text-sm font-medium text-gray-900 leading-relaxed">{q.text}</p>
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAnswers(a => ({ ...a, [current]: i }))}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors
                ${answers[current] === i
                  ? 'bg-navy-50 border-navy-700 text-navy-900 font-medium'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              <span className="font-medium mr-2 text-gray-400">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button disabled={current === 0} onClick={() => setCurrent(c => c - 1)} className="btn-secondary disabled:opacity-40">← Previous</button>
        {current < quiz.questions.length - 1 ? (
          <button onClick={() => setCurrent(c => c + 1)} className="btn-primary">Next →</button>
        ) : (
          <button onClick={() => submitAnswers(false)} disabled={submitting} className="btn-primary bg-green-600 hover:bg-green-700 border-green-600">
            {submitting ? 'Submitting…' : 'Submit quiz'}
          </button>
        )}
      </div>
    </div>
  )
}

function QuizResult({ result, onBack }) {
  return (
    <div className="max-w-xl space-y-4">
      <div className="card text-center py-8">
        <p className="text-4xl font-medium text-gray-900">{result.score}%</p>
        <p className="text-sm text-gray-500 mt-2">{result.correct} / {result.total} correct</p>
        {result.autoSubmitted && <span className="tag tag-amber mt-2 inline-block">Auto-submitted (time ran out)</span>}
      </div>
      <div className="space-y-2">
        {result.gradedAnswers?.map((a, i) => (
          <div key={i} className={`card border-l-4 ${a.isCorrect ? 'border-l-green-500' : 'border-l-red-400'}`}>
            <p className="text-xs text-gray-500 mb-1">Q{i + 1}</p>
            {a.explanation && <p className="text-sm text-gray-700">{a.explanation}</p>}
          </div>
        ))}
      </div>
      <button onClick={onBack} className="btn-secondary">← Back to quizzes</button>
    </div>
  )
}

export default function QuizPage() {
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [result, setResult]         = useState(null)

  if (result)     return <QuizResult result={result} onBack={() => { setResult(null); setActiveQuiz(null) }} />
  if (activeQuiz) return <QuizEngine quizId={activeQuiz} onFinish={setResult} />
  return <QuizList onStart={setActiveQuiz} />
}
