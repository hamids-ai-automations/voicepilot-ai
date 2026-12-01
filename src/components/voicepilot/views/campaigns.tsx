'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Megaphone, Play, Pause, Trophy } from 'lucide-react'
import type { Campaign } from '@/lib/types'
import { toast } from 'sonner'

const statusStyle: Record<string, string> = {
  running: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  scheduled: 'border-sky-500/40 bg-sky-500/10 text-sky-400',
  paused: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  completed: 'border-slate-600 bg-slate-800/60 text-slate-400',
  draft: 'border-slate-600 bg-slate-800/60 text-slate-400',
}

export function CampaignsView() {
  const [campaigns, setCampaigns] = useState<Campaign[] | null>(null)

  const load = () =>
    fetch('/api/campaigns')
      .then((r) => r.json())
      .then(setCampaigns)
      .catch(() => {})

  useEffect(() => {
    load()
  }, [])

  async function setStatus(c: Campaign, status: string) {
    await fetch(`/api/campaigns/${c.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    toast.success(`${c.name} is now ${status}`)
    load()
  }

  if (!campaigns) {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-52 rounded-2xl bg-slate-800/60" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {campaigns.map((c) => {
        const progress = c.totalContacts ? Math.round((c.callsCompleted / c.totalContacts) * 100) : 0
        return (
          <Card key={c.id} className="bg-slate-900/50 border-slate-800 hover:border-emerald-500/30 transition-colors">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Megaphone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{c.name}</div>
                      <div className="text-xs text-slate-500">
                        {c.goal} · Agent: {c.agent?.name ?? 'Unassigned'}
                      </div>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className={`shrink-0 ${statusStyle[c.status] ?? statusStyle.draft}`}>
                  {c.status}
                </Badge>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>
                    {c.callsCompleted.toLocaleString()} / {c.totalContacts.toLocaleString()} contacts called
                  </span>
                  <span className="text-emerald-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-800" />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                  <div className="text-sm font-bold text-slate-100">{c.totalContacts.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-500 uppercase">audience</div>
                </div>
                <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                  <div className="text-sm font-bold text-amber-400">{c.qualified.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-500 uppercase">qualified</div>
                </div>
                <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                  <div className="text-sm font-bold text-emerald-400">{c.successRate}%</div>
                  <div className="text-[10px] text-slate-500 uppercase">success</div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                {c.status === 'running' ? (
                  <Button size="sm" variant="outline" className="flex-1 border-amber-500/40 text-amber-400 hover:bg-amber-500/10" onClick={() => setStatus(c, 'paused')}>
                    <Pause className="h-3.5 w-3.5 mr-1.5" /> Pause
                  </Button>
                ) : c.status === 'completed' ? (
                  <Button size="sm" variant="outline" className="flex-1 border-slate-700 text-slate-400" disabled>
                    <Trophy className="h-3.5 w-3.5 mr-1.5" /> Completed
                  </Button>
                ) : (
                  <Button size="sm" className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={() => setStatus(c, 'running')}>
                    <Play className="h-3.5 w-3.5 mr-1.5" /> Launch campaign
                  </Button>
                )}
                {c.status === 'draft' && (
                  <Button size="sm" variant="outline" className="border-slate-700 hover:bg-slate-800/60" onClick={() => setStatus(c, 'scheduled')}>
                    Schedule
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
