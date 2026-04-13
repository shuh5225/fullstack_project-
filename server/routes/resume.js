const router = require('express').Router()
const supabase = require('../config/supabase')
const axios = require('axios')

const DEMO_USER_ID = '00000000-0000-0000-0000-000000000001'

router.get('/', async (req, res) => {
  try {
    const { data: resume } = await supabase.from('resumes').select('*').eq('user_id', DEMO_USER_ID).single()
    if (!resume) return res.json({ personal_info: {}, education: [], skills: {}, projects: [], experience: [], certifications: [], ats_score: null, ats_breakdown: null })
    res.json(resume)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/', async (req, res) => {
  try {
    const { personal_info, education, skills, projects, experience, certifications } = req.body
    const plainText = [
      personal_info?.name || '',
      ...(skills?.languages || []), ...(skills?.frameworks || []), ...(skills?.tools || []),
      ...(projects || []).map(p => `${p.title} ${p.description}`),
      ...(experience || []).map(e => `${e.role} ${e.description}`),
    ].join('\n')

    let ats_score = null, ats_breakdown = null
    try {
      const { data: scoreData } = await axios.post(`${process.env.FASTAPI_URL}/resume/score`, { text: plainText }, { timeout: 5000 })
      ats_score = scoreData.score
      ats_breakdown = scoreData.breakdown
    } catch {}

    const { data: resume, error } = await supabase.from('resumes')
      .upsert({ user_id: DEMO_USER_ID, personal_info, education, skills, projects, experience, certifications, ats_score, ats_breakdown, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
      .select().single()

    if (error) return res.status(500).json({ message: error.message })
    res.json(resume)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
