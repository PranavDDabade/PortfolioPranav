import mongoose from 'mongoose'

export function isDbConnected() {
  return mongoose.connection.readyState === 1
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('[db] MONGODB_URI not set. Running with fallback portfolio data.')
    return false
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    console.log(`[db] Connected to MongoDB: ${mongoose.connection.host}`)
    return true
  } catch (error) {
    console.warn(`[db] MongoDB connection failed (${error.message}). Serving fallback portfolio data until MongoDB is reachable.`)
    return false
  }
}
