const router = require('express').Router()
const supabase = require('../config/supabase')

const DEMO_USER_ID = '00000000-0000-0000-0000-000000000001'

router.get('/', async (req, res) => {
  try {
    const { type } = req.query
    let query = supabase.from('wiki_entries').select('*, author:users(name, branch, semester)').order('created_at', { ascending: false }).limit(50)
    if (type) query = query.eq('type', type)
    const { data: entries, error } = await query
    if (error) return res.status(500).json({ message: error.message })
    res.json(entries)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { company, role, year, type, outcome, rounds, content, tags } = req.body
    const { data: entry, error } = await supabase
      .from('wiki_entries')
      .insert({ company, role, year, type, outcome, rounds, content, tags, author_id: DEMO_USER_ID })
      .select().single()
    if (error) return res.status(400).json({ message: error.message })
    res.status(201).json(entry)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id/upvote', async (req, res) => {
  try {
    const { data: entry } = await supabase.from('wiki_entries').select('id, upvotes').eq('id', req.params.id).single()
    if (!entry) return res.status(404).json({ message: 'Not found' })
    const upvotes = entry.upvotes || []
    const idx = upvotes.indexOf(DEMO_USER_ID)
    if (idx === -1) upvotes.push(DEMO_USER_ID)
    else upvotes.splice(idx, 1)
    await supabase.from('wiki_entries').update({ upvotes }).eq('id', req.params.id)
    res.json({ upvotes: upvotes.length })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await supabase.from('wiki_entries').delete().eq('id', req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
