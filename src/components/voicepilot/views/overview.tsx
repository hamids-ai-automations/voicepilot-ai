'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Phone,
  PhoneOutgoing,
  Users,
  Trophy,
  Clock,
  TrendingUp,
  Bot,
} from 'lucide-react'
import type { DashboardData } from '@/lib/types'
import { formatDuration, timeAgo } from '@/lib/types'

export function OverviewView() {
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    fetch('/api/dashboard')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
  }, [])

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl bg-slate-800/60" />
          ))}
        </div>
        <Skeleton className="h-80 rounded-2xl bg-slate-800/60" />
      </div>
    )
  }

  const cards = [
    {
      label: 'Total calls',
      value: data.stats.totalCalls.toLocaleString(),
      sub: `${data.stats.completedCalls} completed · ${data.stats.connectRate}% connect rate`,
      icon: Phone,
    },
    {
      label: 'Qualified leads',
      value: data.stats.qualifiedLeads.toLocaleString(),
      sub: `Avg. lead score ${data.stats.avgLeadScore}/100`,
      icon: Trophy,
    },
    {
      label: 'Active campaigns',
      value: String(data.stats.activeCampaigns),
      sub: `${data.stats.totalCampaigns} campaigns total`,
      icon: TrendingUp,
    },
    {
      label: 'Talk time',
      value: `${data.stats.totalMinutes.toLocaleString()}m`,
      sub: `Avg. call ${formatDuration(data.stats.avgDuration)}`,
      icon: Clock,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">{c.label}</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <c.icon className="h-4.5 w-4.5" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-extrabold tracking-tight">{c.value}</div>
              <div className="mt-1 text-xs text-slate-500">{c.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <PhoneOutgoing className="h-4.5 w-4.5 text-emerald-400" /> Call volume — last 30 days
          </CardTitle>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.series} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="callsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} interval={4} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
                labelStyle={{ color: '#94a3b8' }}
              />
              <Area type="monotone" dataKey="calls" stroke="#10b981" fill="url(#callsGrad)" strokeWidth={2} name="Calls" />
              <Area type="monotone" dataKey="leads" stroke="#f59e0b" fill="url(#leadsGrad)" strokeWidth={2} name="Leads" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent calls */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Phone className="h-4.5 w-4.5 text-emerald-400" /> Recent calls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 max-h-96 overflow-y-auto vp-scroll">
            {data.recentCalls.map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-slate-800/40 transition-colors">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-emerald-400">
                  {(c.contact?.name ?? 'Unknown').split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{c.contact?.name ?? 'Unknown caller'}</span>
                    <Badge
                      variant="outline"
                      className={`shrink-0 text-[10px] px-1.5 py-0 ${
                        c.outcome === 'qualified'
                          ? 'border-emerald-500/40 text-emerald-400'
                          : c.outcome === 'no_answer'
                            ? 'border-rose-500/40 text-rose-400'
                            : 'border-slate-600 text-slate-400'
                      }`}
                    >
                      {c.outcome.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{c.summary || `${c.agent?.name ?? 'Agent'} · ${formatDuration(c.durationSec)}`}</p>
                </div>
                <span className="text-[11px] text-slate-500 shrink-0">{timeAgo(c.createdAt)}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top leads */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4.5 w-4.5 text-emerald-400" /> Hottest leads
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.topLeads.map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400">
                  {l.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{l.name}</div>
                  <div className="text-xs text-slate-500 truncate">{l.company ?? l.email ?? l.phone}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-emerald-400">{l.leadScore}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">{l.status}</div>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-xl border border-dashed border-slate-700 px-4 py-3 text-xs text-slate-500">
              <Bot className="h-4 w-4 text-emerald-400/60" />
              AI re-scores every lead after each call — automatically.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
