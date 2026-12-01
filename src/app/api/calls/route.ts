import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/calls - call log (filters: ?agentId=&status=&outcome=)
export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams
    const agentId = sp.get('agentId')
    const status = sp.get('status')
    const where: Record<string, unknown> = {}
    if (agentId && agentId !== 'all') where.agentId = agentId
    if (status && status !== 'all') where.status = status

    const calls = await db.call.findMany({
      where,
      include: { contact: true, agent: true, campaign: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    })
    return NextResponse.json(calls)
  } catch (error) {
    console.error('Calls API error:', error)
    return NextResponse.json({ error: 'Failed to load calls' }, { status: 500 })
  }
}
