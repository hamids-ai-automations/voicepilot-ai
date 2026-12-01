import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/calls/[id] - single call with transcript
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const call = await db.call.findUnique({
      where: { id },
      include: { contact: true, agent: true, campaign: true },
    })
    if (!call) return NextResponse.json({ error: 'Call not found' }, { status: 404 })
    return NextResponse.json(call)
  } catch (error) {
    console.error('Call detail error:', error)
    return NextResponse.json({ error: 'Failed to load call' }, { status: 500 })
  }
}
