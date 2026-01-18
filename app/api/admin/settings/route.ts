import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { saveSettings } from '@/lib/settings'

export async function GET() {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // This is handled by the page component
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}

export async function PUT(request: NextRequest) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const settings = await request.json()
    await saveSettings(settings)
    return NextResponse.json({ success: true, settings })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
