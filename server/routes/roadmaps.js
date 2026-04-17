const router = require('express').Router()
const db = require('../config/db')

const DEMO_USER_ID = 1

router.get('/', (req, res) => {
  try {
    const roadmaps = db.prepare('SELECT * FROM roadmaps').all()
    const progressRows = db.prepare('SELECT roadmap_id, completed_steps FROM roadmap_progress WHERE user_id = ?').all(DEMO_USER_ID)

    const result = roadmaps.map(r => {
      const prog = progressRows.find(p => p.roadmap_id === r.id)
      const completed = prog ? JSON.parse(prog.completed_steps) : []
      return {
        ...r,
        steps: JSON.parse(r.steps),
        completedSteps: completed.length,
        percentComplete: r.total_steps ? Math.round((completed.length / r.total_steps) * 100) : 0,
      }
    })
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id', (req, res) => {
  try {
    const roadmap = db.prepare('SELECT * FROM roadmaps WHERE id = ?').get(req.params.id)
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' })

    const prog = db.prepare('SELECT completed_steps FROM roadmap_progress WHERE user_id = ? AND roadmap_id = ?').get(DEMO_USER_ID, req.params.id)
    res.json({
      ...roadmap,
      steps: JSON.parse(roadmap.steps),
      completedSteps: prog ? JSON.parse(prog.completed_steps) : [],
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id/progress', (req, res) => {
  try {
    const { stepIndex } = req.body
    const existing = db.prepare('SELECT id, completed_steps FROM roadmap_progress WHERE user_id = ? AND roadmap_id = ?').get(DEMO_USER_ID, req.params.id)

    if (!existing) {
      db.prepare('INSERT INTO roadmap_progress (user_id, roadmap_id, completed_steps) VALUES (?, ?, ?)').run(DEMO_USER_ID, req.params.id, JSON.stringify([stepIndex]))
    } else {
      const steps = JSON.parse(existing.completed_steps)
      if (!steps.includes(stepIndex)) steps.push(stepIndex)
      db.prepare('UPDATE roadmap_progress SET completed_steps = ?, last_updated = datetime("now") WHERE id = ?').run(JSON.stringify(steps), existing.id)
    }
    res.json({ message: 'Progress updated' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
