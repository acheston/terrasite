import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'

// In production, store this in environment variable
// For now, default password is "admin" - should be changed immediately
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '$2a$10$rOzJ6K8Z1qxqU8Y5Xq3X8uQ8L2pZ8qJ8qJ8qJ8qJ8qJ8qJ8qJ8q'

const SESSION_COOKIE = 'admin_session'
const SESSION_SECRET = process.env.SESSION_SECRET || 'change-this-in-production'

export async function verifyPassword(password: string): Promise<boolean> {
  // If no hash is set, use default password "admin"
  if (!process.env.ADMIN_PASSWORD_HASH) {
    return password === 'admin'
  }
  return await bcrypt.compare(password, ADMIN_PASSWORD_HASH)
}

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10)
}

export async function createSession(): Promise<string> {
  // Simple session token (in production, use a proper session library)
  const sessionToken = Buffer.from(`${Date.now()}-${SESSION_SECRET}`).toString('base64')
  return sessionToken
}

export async function verifySession(): Promise<boolean> {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE)
  
  if (!session) {
    return false
  }
  
  try {
    // Verify session token
    const decoded = Buffer.from(session.value, 'base64').toString('utf8')
    const [timestamp] = decoded.split('-')
    const sessionAge = Date.now() - parseInt(timestamp)
    
    // Session expires after 24 hours
    if (sessionAge > 24 * 60 * 60 * 1000) {
      return false
    }
    
    return true
  } catch {
    return false
  }
}

export async function setSession(sessionToken: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60, // 24 hours
  })
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}
