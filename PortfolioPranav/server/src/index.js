import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { connectDB, isDbConnected } from './config/db.js'
import { seedDatabase } from './services/seedService.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import authRoutes from './routes/authRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import { errorHandler } from './middleware/errorHandler.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const port = Number(process.env.PORT) || 5050

app.use(helmet({ contentSecurityPolicy: false }))
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map((s) => s.trim()) : true,
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: isDbConnected() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api', portfolioRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

// Serve built React client in production if present
const clientDist = path.resolve(__dirname, '../../client/dist')
if (fs.existsSync(clientDist)) {
  // Every page is its own HTML file, so /work/cloudvault serves work/cloudvault.html.
  app.use(express.static(clientDist, { extensions: ['html'] }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.status(404).sendFile(path.join(clientDist, '404.html'))
  })
}

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API route not found' })
  }
  next()
})

app.use(errorHandler)

async function start() {
  const connected = await connectDB()
  if (connected) {
    await seedDatabase()
  }

  app.listen(port, () => {
    console.log(`[server] Listening on http://localhost:${port}`)
  })
}

start()
