import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/plans - subscription plans
export async function GET() {
  try {
    const plans = await db.plan.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(plans)
  } catch (error) {
    console.error('Plans API error:', error)
    return NextResponse.json({ error: 'Failed to load plans' }, { status: 500 })
  }
}
