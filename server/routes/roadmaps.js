const router = require('express').Router()
const supabase = require('../config/supabase')

const DEMO_USER_ID = '00000000-0000-0000-0000-000000000001'

router.get('/', async (req, res) => {
  try {
    const { data: roadmaps, error } = await supabase
      .from('roadmaps')
      .select('id, title, topic, description, icon, total_steps')

    if (error) return res.status(500).json({ message: error.message })

    const { data: progressRows } = await supabase
      .from('roadmap_progress')
      .select('roadmap_id, completed_steps')
      .eq('user_id', DEMO_USER_ID)

    const result = roadmaps.map(r => {
      const prog = progressRows?.find(p => p.roadmap_id === r.id)
      const completedCount = prog ? prog.completed_steps.length : 0
      return {
        ...r,
        completedSteps: completedCount,
        percentComplete: r.total_steps ? Math.round((completedCount / r.total_steps) * 100) : 0,
      }
    })
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const { data: roadmap, error } = await supabase
      .from('roadmaps').select('*').eq('id', req.params.id).single()
    if (error || !roadmap) return res.status(404).json({ message: 'Roadmap not found' })

    const { data: prog } = await supabase
      .from('roadmap_progress').select('completed_steps')
      .eq('user_id', DEMO_USER_ID).eq('roadmap_id', req.params.id).single()

    res.json({ ...roadmap, completedSteps: prog?.completed_steps || [] })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id/progress', async (req, res) => {
  try {
    const { stepIndex } = req.body
    const { data: existing } = await supabase
      .from('roadmap_progress').select('id, completed_steps')
      .eq('user_id', DEMO_USER_ID).eq('roadmap_id', req.params.id).single()

    if (!existing) {
      await supabase.from('roadmap_progress').insert({ user_id: DEMO_USER_ID, roadmap_id: req.params.id, completed_steps: [stepIndex] })
    } else {
      const steps = existing.completed_steps || []
      if (!steps.includes(stepIndex)) steps.push(stepIndex)
      await supabase.from('roadmap_progress').update({ completed_steps: steps, last_updated: new Date().toISOString() }).eq('id', existing.id)
    }
    res.json({ message: 'Progress updated' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
