import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/dashboard - aggregated workspace stats
export async function GET() {
  try {
    const [agents, campaigns, contacts, calls, usage] = await Promise.all([
      db.agent.findMany({ orderBy: { createdAt: 'asc' } }),
      db.campaign.findMany({ include: { agent: true }, orderBy: { createdAt: 'desc' } }),
      db.contact.findMany({ orderBy: { leadScore: 'desc' } }),
      db.call.findMany({
        include: { contact: true, agent: true },
        orderBy: { createdAt: 'desc' },
      }),
      db.usageStat.findMany({ orderBy: { date: 'asc' } }),
    ])

    const activeCampaigns = campaigns.filter((c) => c.status === 'running').length
    const qualifiedLeads = contacts.filter((c) => c.status === 'qualified' || c.status === 'won').length
    const completedCalls = calls.filter((c) => c.status === 'completed').length
    const totalMinutes = Math.round(calls.reduce((a, c) => a + c.durationSec, 0) / 60)
    const completed = calls.filter((c) => c.status === 'completed')
    const avgDuration = completed.length
      ? Math.round(calls.reduce((a, c) => a + c.durationSec, 0) / completed.length)
      : 0
    const connectRate = calls.length ? Math.round((completedCalls / calls.length) * 100) : 0
    const avgLeadScore = contacts.length
      ? Math.round(contacts.reduce((a, c) => a + c.leadScore, 0) / contacts.length)
      : 0

    const series = usage.slice(-30).map((u) => ({
      date: u.date.slice(5),
      calls: u.calls,
      minutes: u.minutes,
      leads: u.leads,
    }))

    const byAgent = agents.map((a) => ({
      name: a.name,
      calls: calls.filter((c) => c.agentId === a.id).length,
      successRate: a.successRate,
    }))

    return NextResponse.json({
      stats: {
        totalCalls: calls.length,
        completedCalls,
        activeCampaigns,
        totalCampaigns: campaigns.length,
        totalContacts: contacts.length,
        qualifiedLeads,
        totalMinutes,
        avgDuration,
        connectRate,
        avgLeadScore,
      },
      series,
      byAgent,
      recentCalls: calls.slice(0, 8),
      topLeads: contacts.slice(0, 5),
    })
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json({ error: 'Failed to load dashboard' }, { status: 500 })
  }
}
