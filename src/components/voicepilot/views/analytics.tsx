'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { TrendingUp, DollarSign, Users, Phone } from 'lucide-react'
import type { AnalyticsData } from '@/lib/types'

const OUTCOME_COLORS: Record<string, string> = {
  qualified: '#10b981',
  connected: '#34d399',
  callback: '#f59e0b',
  not_interested: '#fb7185',
  no_answer: '#64748b',
}

export function AnalyticsView() {
  const [data, setData] = useState<AnalyticsData | null>(null)

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
  }, [])

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl bg-slate-800/60" />
          ))}
        </div>
        <Skeleton className="h-80 rounded-2xl bg-slate-800/60" />
      </div>
    )
  }

  const totals = [
    { label: 'Calls (30 days)', value: data.totals.totalCalls.toLocaleString(), icon: Phone },
    { label: 'Talk minutes', value: `${data.totals.totalMinutes.toLocaleString()}m`, icon: TrendingUp },
    { label: 'Leads generated', value: data.totals.totalLeads.toLocaleString(), icon: Users },
    { label: 'Estimated spend', value: `$${data.totals.totalCost.toFixed(2)}`, icon: DollarSign },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {totals.map((t) => (
          <Card key={t.label} className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">{t.label}</span>
                <t.icon className="h-4.5 w-4.5 text-emerald-400" />
              </div>
              <div className="mt-2 text-2xl font-extrabold">{t.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="bg-slate-900/50 border-slate-800 lg:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Leads generated per day</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.series} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} interval={4} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#10b981" fill="url(#analyticsLeads)" strokeWidth={2} name="Leads" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Call outcomes</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.outcomeBreakdown}
                  dataKey="count"
                  nameKey="outcome"
                  innerRadius="55%"
                  outerRadius="80%"
                  paddingAngle={3}
                >
                  {data.outcomeBreakdown.map((entry) => (
                    <Cell key={entry.outcome} fill={OUTCOME_COLORS[entry.outcome] ?? '#64748b'} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 -mt-4">
              {data.outcomeBreakdown.map((o) => (
                <span key={o.outcome} className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: OUTCOME_COLORS[o.outcome] }} />
                  {o.outcome.replace('_', ' ')} ({o.count})
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Agent performance — success rate by agent</CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.agentPerformance} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }}
                cursor={{ fill: 'rgba(16,185,129,0.06)' }}
              />
              <Bar dataKey="successRate" fill="#10b981" radius={[6, 6, 0, 0]} name="Success rate %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Campaign ROI snapshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.campaignPerformance.slice(0, 6).map((c) => {
            const progress = c.totalContacts ? Math.round((c.callsCompleted / c.totalContacts) * 100) : 0
            return (
              <div key={c.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium truncate">{c.name}</span>
                  <span className="text-xs text-slate-400 shrink-0 ml-3">
                    {c.qualified} qualified / {c.callsCompleted} called
                  </span>
                </div>
                <Progress value={progress} className="h-1.5 bg-slate-800" />
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
