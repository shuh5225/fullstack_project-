const router = require('express').Router()
const supabase = require('../config/supabase')
const axios = require('axios')

const DEMO_USER_ID = '00000000-0000-0000-0000-000000000001'

router.get('/', async (req, res) => {
  try {
    const { topic } = req.query
    let query = supabase.from('quizzes').select('id, title, topic, subtopic, duration_minutes, is_active, created_at').eq('is_active', true)
    if (topic) query = query.eq('topic', topic)
    const { data: quizzes, error } = await query
    if (error) return res.status(500).json({ message: error.message })
    res.json(quizzes)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/my-attempts', async (req, res) => {
  try {
    const { data: attempts, error } = await supabase
      .from('quiz_attempts')
      .select('id, score, time_taken, auto_submitted, completed_at, quiz:quizzes(title, topic)')
      .eq('user_id', DEMO_USER_ID)
      .order('completed_at', { ascending: false })
      .limit(20)
    if (error) return res.status(500).json({ message: error.message })
    res.json(attempts)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id/questions', async (req, res) => {
  try {
    const { data: quiz, error } = await supabase
      .from('quizzes').select('id, title, topic, duration_minutes, questions').eq('id', req.params.id).single()
    if (error || !quiz) return res.status(404).json({ message: 'Quiz not found' })
    const safeQuestions = quiz.questions.map(({ correctIndex, explanation, ...q }) => q)
    res.json({ id: quiz.id, title: quiz.title, topic: quiz.topic, durationMinutes: quiz.duration_minutes, totalQuestions: quiz.questions.length, questions: safeQuestions })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/:id/submit', async (req, res) => {
  const { answers, timeTaken, autoSubmitted } = req.body
  try {
    const { data: quiz, error } = await supabase.from('quizzes').select('id, title, topic, questions').eq('id', req.params.id).single()
    if (error || !quiz) return res.status(404).json({ message: 'Quiz not found' })

    let correct = 0
    const gradedAnswers = answers.map(ans => {
      const question = quiz.questions[ans.questionIndex]
      const isCorrect = question && ans.selectedIndex === question.correctIndex
      if (isCorrect) correct++
      return { ...ans, isCorrect, correctIndex: question?.correctIndex, explanation: question?.explanation }
    })
    const score = Math.round((correct / quiz.questions.length) * 100)

    const { data: attempt, error: attemptError } = await supabase
      .from('quiz_attempts')
      .insert({ user_id: DEMO_USER_ID, quiz_id: quiz.id, answers, score, time_taken: timeTaken, auto_submitted: autoSubmitted || false })
      .select('id').single()

    if (attemptError) return res.status(500).json({ message: attemptError.message })

    axios.post(`${process.env.FASTAPI_URL}/analytics/quiz/record`, { userId: DEMO_USER_ID, quizId: quiz.id, topic: quiz.topic, score, timeTaken, autoSubmitted }).catch(() => {})

    res.json({ attemptId: attempt.id, score, correct, total: quiz.questions.length, timeTaken, autoSubmitted, gradedAnswers })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
