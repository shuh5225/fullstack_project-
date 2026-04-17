const router = require('express').Router()
const db = require('../config/db')
const axios = require('axios')

const DEMO_USER_ID = 1
const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000'

router.get('/', (req, res) => {
  try {
    const resume = db.prepare('SELECT * FROM resumes WHERE user_id = ?').get(DEMO_USER_ID)
    if (!resume) {
      return res.json({ personal_info: {}, education: [], skills: {}, projects: [], experience: [], certifications: [], ats_score: null, ats_breakdown: null })
    }
    res.json({
      ...resume,
      personal_info:  JSON.parse(resume.personal_info  || '{}'),
      education:      JSON.parse(resume.education      || '[]'),
      skills:         JSON.parse(resume.skills         || '{}'),
      projects:       JSON.parse(resume.projects       || '[]'),
      experience:     JSON.parse(resume.experience     || '[]'),
      certifications: JSON.parse(resume.certifications || '[]'),
      ats_breakdown:  resume.ats_breakdown ? JSON.parse(resume.ats_breakdown) : null,
    })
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
      const { data } = await axios.post(`${FASTAPI_URL}/resume/score`, { text: plainText }, { timeout: 5000 })
      ats_score = data.score
      ats_breakdown = data.breakdown
    } catch {}

    const existing = db.prepare('SELECT id FROM resumes WHERE user_id = ?').get(DEMO_USER_ID)
    if (existing) {
      db.prepare(`
        UPDATE resumes SET personal_info=?, education=?, skills=?, projects=?, experience=?,
        certifications=?, ats_score=?, ats_breakdown=?, updated_at=datetime('now') WHERE user_id=?
      `).run(
        JSON.stringify(personal_info), JSON.stringify(education), JSON.stringify(skills),
        JSON.stringify(projects), JSON.stringify(experience), JSON.stringify(certifications),
        ats_score, ats_breakdown ? JSON.stringify(ats_breakdown) : null, DEMO_USER_ID
      )
    } else {
      db.prepare(`
        INSERT INTO resumes (user_id, personal_info, education, skills, projects, experience, certifications, ats_score, ats_breakdown)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        DEMO_USER_ID, JSON.stringify(personal_info), JSON.stringify(education), JSON.stringify(skills),
        JSON.stringify(projects), JSON.stringify(experience), JSON.stringify(certifications),
        ats_score, ats_breakdown ? JSON.stringify(ats_breakdown) : null
      )
    }

    const resume = db.prepare('SELECT * FROM resumes WHERE user_id = ?').get(DEMO_USER_ID)
    res.json({
      ...resume,
      personal_info:  JSON.parse(resume.personal_info  || '{}'),
      education:      JSON.parse(resume.education      || '[]'),
      skills:         JSON.parse(resume.skills         || '{}'),
      projects:       JSON.parse(resume.projects       || '[]'),
      experience:     JSON.parse(resume.experience     || '[]'),
      certifications: JSON.parse(resume.certifications || '[]'),
      ats_breakdown:  resume.ats_breakdown ? JSON.parse(resume.ats_breakdown) : null,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
