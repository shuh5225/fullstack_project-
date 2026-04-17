const router = require('express').Router()
const db = require('../config/db')

const DEMO_USER_ID = 1

router.get('/', (req, res) => {
  try {
    const { type } = req.query
    let entries
    if (type) {
      entries = db.prepare(`
        SELECT w.*, u.name as author_name, u.branch as author_branch, u.semester as author_semester
        FROM wiki_entries w LEFT JOIN users u ON u.id = w.author_id
        WHERE w.type = ? ORDER BY w.created_at DESC LIMIT 50
      `).all(type)
    } else {
      entries = db.prepare(`
        SELECT w.*, u.name as author_name, u.branch as author_branch, u.semester as author_semester
        FROM wiki_entries w LEFT JOIN users u ON u.id = w.author_id
        ORDER BY w.created_at DESC LIMIT 50
      `).all()
    }

    const result = entries.map(e => ({
      ...e,
      tags: JSON.parse(e.tags || '[]'),
      upvotes: JSON.parse(e.upvotes || '[]'),
      author: { name: e.author_name, branch: e.author_branch, semester: e.author_semester }
    }))
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', (req, res) => {
  try {
    const { company, role, year, type, outcome, rounds, content, tags } = req.body
    const result = db.prepare(`
      INSERT INTO wiki_entries (author_id, company, role, year, type, outcome, rounds, content, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(DEMO_USER_ID, company, role, year, type, outcome, rounds, content, JSON.stringify(tags || []))

    const entry = db.prepare('SELECT * FROM wiki_entries WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({ ...entry, tags: JSON.parse(entry.tags), upvotes: JSON.parse(entry.upvotes) })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id/upvote', (req, res) => {
  try {
    const entry = db.prepare('SELECT id, upvotes FROM wiki_entries WHERE id = ?').get(req.params.id)
    if (!entry) return res.status(404).json({ message: 'Not found' })

    const upvotes = JSON.parse(entry.upvotes || '[]')
    const idx = upvotes.indexOf(DEMO_USER_ID)
    if (idx === -1) upvotes.push(DEMO_USER_ID)
    else upvotes.splice(idx, 1)

    db.prepare('UPDATE wiki_entries SET upvotes = ? WHERE id = ?').run(JSON.stringify(upvotes), req.params.id)
    res.json({ upvotes: upvotes.length })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM wiki_entries WHERE id = ?').run(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
