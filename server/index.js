import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { initDatabase } from './db.js'

import authRoutes from './routes/auth.js'
import esstrackRoutes from './routes/esstrack.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5002

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/esstrack', esstrackRoutes)

app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'healthy',
    system: 'ESS-Track Standalone Platform',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  })
})

const distDir = path.join(__dirname, '..', 'dist')
const distIndex = path.join(distDir, 'index.html')
if (fs.existsSync(distIndex)) {
  app.use(express.static(distDir))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
      return next()
    }
    res.sendFile(distIndex)
  })
}

initDatabase()

app.listen(PORT, () => {
  console.log(`✓ ESS-Track Server listening on http://localhost:${PORT}`)
})
