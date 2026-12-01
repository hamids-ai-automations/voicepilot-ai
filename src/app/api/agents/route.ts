import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/agents - list agents
export async function GET() {
  try {
    const agents = await db.agent.findMany({
      orderBy: { createdAt: 'asc' },
      include: { _count: { select: { calls: true, campaigns: true } } },
    })
    return NextResponse.json(agents)
  } catch (error) {
    console.error('Agents API error:', error)
    return NextResponse.json({ error: 'Failed to load agents' }, { status: 500 })
  }
}

// POST /api/agents - create agent
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body.name || !body.role) {
      return NextResponse.json({ error: 'Name and role are required' }, { status: 400 })
    }
    const agent = await db.agent.create({
      data: {
        name: String(body.name),
        role: String(body.role),
        type: body.type || 'natural',
        status: body.status || 'draft',
        description: body.description || '',
        systemPrompt: body.systemPrompt || '',
        personality: body.personality || 'professional',
        voice: body.voice || 'aria',
        language: body.language || 'en-US',
      },
    })
    return NextResponse.json(agent, { status: 201 })
  } catch (error) {
    console.error('Create agent error:', error)
    return NextResponse.json({ error: 'Failed to create agent' }, { status: 500 })
  }
}
