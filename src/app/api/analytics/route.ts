import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/analytics - usage trends and outcome breakdown
export async function GET() {
  try {
    const [usage, calls, agents, campaigns] = await Promise.all([
      db.usageStat.findMany({ orderBy: { date: 'asc' } }),
      db.call.findMany(),
      db.agent.findMany(),
      db.campaign.findMany({ include: { agent: true } }),
    ])

    const series = usage.map((u) => ({
      date: u.date.slice(5),
      calls: u.calls,
      minutes: u.minutes,
      leads: u.leads,
      cost: u.cost,
    }))

    const outcomeBreakdown = ['qualified', 'connected', 'callback', 'not_interested', 'no_answer'].map((o) => ({
      outcome: o,
      count: calls.filter((c) => c.outcome === o).length,
    }))

    const sentimentBreakdown = ['positive', 'neutral', 'negative'].map((s) => ({
      sentiment: s,
      count: calls.filter((c) => c.sentiment === s).length,
    }))

    const agentPerformance = agents
      .filter((a) => a.callsHandled > 0)
      .map((a) => ({
        name: a.name,
        role: a.role,
        callsHandled: a.callsHandled,
        successRate: a.successRate,
        localCalls: calls.filter((c) => c.agentId === a.id).length,
      }))

    const campaignPerformance = campaigns.map((c) => ({
      id: c.id,
      name: c.name,
      goal: c.goal,
      status: c.status,
      agent: c.agent?.name || 'Unassigned',
      totalContacts: c.totalContacts,
      callsCompleted: c.callsCompleted,
      qualified: c.qualified,
      successRate: c.successRate,
    }))

    const totalCost = usage.reduce((a, u) => a + u.cost, 0)
    const totalMinutes = usage.reduce((a, u) => a + u.minutes, 0)
    const totalLeads = usage.reduce((a, u) => a + u.leads, 0)

    return NextResponse.json({
      series,
      outcomeBreakdown,
      sentimentBreakdown,
      agentPerformance,
      campaignPerformance,
      totals: {
        totalCost: Math.round(totalCost * 100) / 100,
        totalMinutes,
        totalLeads,
        totalCalls: usage.reduce((a, u) => a + u.calls, 0),
      },
    })
  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json({ error: 'Failed to load analytics' }, { status: 500 })
  }
}
