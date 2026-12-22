import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import { seedDatabase } from './services/seedService.js'

const reset = process.argv.includes('--reset')

async function run() {
  const connected = await connectDB()
  if (!connected) {
    console.error('[seed] Cannot seed because MongoDB is unreachable.')
    process.exit(1)
  }

  await seedDatabase({ reset })
  await mongoose.disconnect()
  console.log('[seed] Done.')
}

run().catch((err) => {
  console.error('[seed] Failed:', err)
  process.exit(1)
})
