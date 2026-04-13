require('dotenv').config()
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')


console.log('SUPABASE_URL:', process.env.SUPABASE_URL)
console.log('KEY starts with:', process.env.SUPABASE_SERVICE_KEY?.slice(0, 20))

const roadmapRoutes = require('./routes/roadmaps')
const quizRoutes    = require('./routes/quizzes')
const wikiRoutes    = require('./routes/wiki')
const resumeRoutes  = require('./routes/resume')

const app = express()

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/roadmaps', roadmapRoutes)
app.use('/api/quizzes',  quizRoutes)
app.use('/api/wiki',     wikiRoutes)
app.use('/api/resume',   resumeRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'placement-portal-api' }))

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' })
})

app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
)
