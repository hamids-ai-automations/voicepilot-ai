import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/campaigns - list campaigns
export async function GET() {
  try {
    const campaigns = await db.campaign.findMany({
      include: { agent: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(campaigns)
  } catch (error) {
    console.error('Campaigns API error:', error)
    return NextResponse.json({ error: 'Failed to load campaigns' }, { status: 500 })
  }
}

// POST /api/campaigns - create campaign
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body.name || !body.goal) {
      return NextResponse.json({ error: 'Name and goal are required' }, { status: 400 })
    }
    const campaign = await db.campaign.create({
      data: {
        name: String(body.name),
        goal: String(body.goal),
        agentId: body.agentId || null,
        status: body.status || 'draft',
        totalContacts: Number(body.totalContacts) || 0,
        scheduleStart: body.scheduleStart ? new Date(body.scheduleStart) : null,
      },
      include: { agent: true },
    })
    return NextResponse.json(campaign, { status: 201 })
  } catch (error) {
    console.error('Create campaign error:', error)
    return NextResponse.json({ error: 'Failed to create campaign' }, { status: 500 })
  }
}
