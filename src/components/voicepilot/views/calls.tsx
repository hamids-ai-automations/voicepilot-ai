'use client'

import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Phone, PhoneIncoming, PhoneOutgoing, FileText } from 'lucide-react'
import type { CallRecord } from '@/lib/types'
import { formatDuration, timeAgo } from '@/lib/types'

const outcomeStyle: Record<string, string> = {
  qualified: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  connected: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400/80',
  callback: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  not_interested: 'border-rose-500/40 bg-rose-500/10 text-rose-400',
  no_answer: 'border-slate-600 bg-slate-800/60 text-slate-400',
}

const sentimentStyle: Record<string, string> = {
  positive: 'text-emerald-400',
  neutral: 'text-slate-400',
  negative: 'text-rose-400',
}

export function CallsView() {
  const [calls, setCalls] = useState<CallRecord[] | null>(null)
  const [selected, setSelected] = useState<CallRecord | null>(null)

  useEffect(() => {
    fetch('/api/calls')
      .then((r) => r.json())
      .then(setCalls)
      .catch(() => {})
  }, [])

  if (!calls) {
    return <Skeleton className="h-96 rounded-2xl bg-slate-800/60" />
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden">
        <div className="max-h-[72vh] overflow-y-auto vp-scroll">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="text-slate-400">Direction</TableHead>
                <TableHead className="text-slate-400">Contact</TableHead>
                <TableHead className="text-slate-400 hidden md:table-cell">Agent</TableHead>
                <TableHead className="text-slate-400">Outcome</TableHead>
                <TableHead className="text-slate-400 hidden sm:table-cell">Duration</TableHead>
                <TableHead className="text-slate-400 hidden lg:table-cell">Sentiment</TableHead>
                <TableHead className="text-slate-400 hidden sm:table-cell">When</TableHead>
                <TableHead className="text-slate-400 text-right">Transcript</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {calls.map((c) => (
                <TableRow key={c.id} className="border-slate-800/70">
                  <TableCell>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                      {c.direction === 'inbound' ? (
                        <PhoneIncoming className="h-4 w-4 text-amber-400" />
                      ) : (
                        <PhoneOutgoing className="h-4 w-4 text-emerald-400" />
                      )}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">{c.contact?.name ?? 'Unknown'}</div>
                    <div className="text-xs text-slate-500">{c.contact?.company ?? c.contact?.phone ?? ''}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-slate-300">{c.agent?.name ?? '—'}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={outcomeStyle[c.outcome] ?? outcomeStyle.no_answer}>
                      {c.outcome.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell font-mono text-xs text-slate-400">{formatDuration(c.durationSec)}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className={`text-xs font-semibold capitalize ${sentimentStyle[c.sentiment] ?? ''}`}>
                      {c.sentiment}
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-xs text-slate-500">{timeAgo(c.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" className="border-slate-700 hover:bg-slate-800/60" onClick={() => setSelected(c)}>
                      <FileText className="h-3.5 w-3.5 mr-1" /> View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-slate-800 px-4 py-3 text-xs text-slate-500 flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-emerald-400" />
          {calls.length} calls · every call auto-transcribed, summarized and scored by AI
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selected?.contact?.name ?? 'Call'} — transcript
              {selected && (
                <Badge variant="outline" className={outcomeStyle[selected.outcome] ?? outcomeStyle.no_answer}>
                  {selected.outcome.replace('_', ' ')}
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              {selected?.agent?.name} · {selected && formatDuration(selected.durationSec)} · {selected && timeAgo(selected.createdAt)} · lead score {selected?.leadScore}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 max-h-[55vh] overflow-y-auto vp-scroll">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
                <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold mb-1">AI summary</div>
                <p className="text-sm text-slate-300">{selected.summary || 'No summary available.'}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">Transcript</div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed">
                  {selected.transcript || 'No transcript available.'}
                </pre>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
