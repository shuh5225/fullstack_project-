const router = require('express').Router()
const db = require('../config/db')
const axios = require('axios')

const DEMO_USER_ID = 1
const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000'

router.get('/', (req, res) => {
  try {
    const { topic } = req.query
    let quizzes
    if (topic) {
      quizzes = db.prepare('SELECT id, title, topic, subtopic, duration_minutes, is_active, created_at FROM quizzes WHERE is_active = 1 AND topic = ?').all(topic)
    } else {
      quizzes = db.prepare('SELECT id, title, topic, subtopic, duration_minutes, is_active, created_at FROM quizzes WHERE is_active = 1').all()
    }
    res.json(quizzes)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/my-attempts', (req, res) => {
  try {
    const attempts = db.prepare(`
      SELECT qa.id, qa.score, qa.time_taken, qa.auto_submitted, qa.completed_at,
             q.title as quiz_title, q.topic as quiz_topic
      FROM quiz_attempts qa
      JOIN quizzes q ON q.id = qa.quiz_id
      WHERE qa.user_id = ?
      ORDER BY qa.completed_at DESC
      LIMIT 20
    `).all(DEMO_USER_ID)

    const result = attempts.map(a => ({
      id: a.id, score: a.score, time_taken: a.time_taken,
      auto_submitted: a.auto_submitted, completed_at: a.completed_at,
      quiz: { title: a.quiz_title, topic: a.quiz_topic }
    }))
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id/questions', (req, res) => {
  try {
    const quiz = db.prepare('SELECT * FROM quizzes WHERE id = ?').get(req.params.id)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    const questions = JSON.parse(quiz.questions)
    const safeQuestions = questions.map(({ correctIndex, explanation, ...q }) => q)

    res.json({
      id: quiz.id, title: quiz.title, topic: quiz.topic,
      durationMinutes: quiz.duration_minutes,
      totalQuestions: questions.length,
      questions: safeQuestions,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/:id/submit', (req, res) => {
  try {
    const { answers, timeTaken, autoSubmitted } = req.body
    const quiz = db.prepare('SELECT * FROM quizzes WHERE id = ?').get(req.params.id)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    const questions = JSON.parse(quiz.questions)
    let correct = 0
    const gradedAnswers = answers.map(ans => {
      const question = questions[ans.questionIndex]
      const isCorrect = question && ans.selectedIndex === question.correctIndex
      if (isCorrect) correct++
      return { ...ans, isCorrect, correctIndex: question?.correctIndex, explanation: question?.explanation }
    })
    const score = Math.round((correct / questions.length) * 100)

    const result = db.prepare(`
      INSERT INTO quiz_attempts (user_id, quiz_id, answers, score, time_taken, auto_submitted)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(DEMO_USER_ID, quiz.id, JSON.stringify(answers), score, timeTaken, autoSubmitted ? 1 : 0)

    axios.post(`${FASTAPI_URL}/analytics/quiz/record`, { userId: DEMO_USER_ID, quizId: quiz.id, topic: quiz.topic, score, timeTaken, autoSubmitted }).catch(() => {})

    res.json({ attemptId: result.lastInsertRowid, score, correct, total: questions.length, timeTaken, autoSubmitted, gradedAnswers })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
