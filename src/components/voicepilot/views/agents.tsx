'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Bot, Plus, PhoneCall, PhoneIncoming, Workflow, BrainCircuit, Trash2 } from 'lucide-react'
import type { Agent } from '@/lib/types'
import { toast } from 'sonner'

const typeIcon = (t: string) =>
  t === 'inbound' ? PhoneIncoming : t === 'flow' ? Workflow : BrainCircuit

const statusStyle: Record<string, string> = {
  active: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  paused: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  draft: 'border-slate-600 bg-slate-800/60 text-slate-400',
}

export function AgentsView() {
  const [agents, setAgents] = useState<Agent[] | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ name: '', role: '', description: '', systemPrompt: '', type: 'natural' })

  const load = () =>
    fetch('/api/agents')
      .then((r) => r.json())
      .then(setAgents)
      .catch(() => {})

  useEffect(() => {
    load()
  }, [])

  async function toggleStatus(agent: Agent) {
    const next = agent.status === 'active' ? 'paused' : 'active'
    await fetch(`/api/agents/${agent.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    })
    toast.success(`${agent.name} is now ${next}`)
    load()
  }

  async function remove(id: string, name: string) {
    await fetch(`/api/agents/${id}`, { method: 'DELETE' })
    toast.success(`${name} deleted`)
    load()
  }

  async function create() {
    if (!form.name.trim() || !form.role.trim()) {
      toast.error('Name and role are required')
      return
    }
    await fetch('/api/agents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    toast.success(`${form.name} created`)
    setDialogOpen(false)
    setForm({ name: '', role: '', description: '', systemPrompt: '', type: 'natural' })
    load()
  }

  if (!agents) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-56 rounded-2xl bg-slate-800/60" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          {agents.filter((a) => a.status === 'active').length} active of {agents.length} agents
        </p>
        <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" /> New agent
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((a) => {
          const Icon = typeIcon(a.type)
          return (
            <Card key={a.id} className="bg-slate-900/50 border-slate-800 hover:border-emerald-500/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold">{a.name}</div>
                      <div className="text-xs text-slate-500">{a.role}</div>
                    </div>
                  </div>
                  <Badge variant="outline" className={statusStyle[a.status] ?? statusStyle.draft}>
                    {a.status}
                  </Badge>
                </div>
                <p className="mt-4 text-sm text-slate-400 leading-relaxed line-clamp-2 min-h-10">{a.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                    <div className="text-sm font-bold text-slate-100">{(a._count?.calls ?? 0).toString()}</div>
                    <div className="text-[10px] text-slate-500 uppercase">recent calls</div>
                  </div>
                  <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                    <div className="text-sm font-bold text-emerald-400">{a.successRate}%</div>
                    <div className="text-[10px] text-slate-500 uppercase">success</div>
                  </div>
                  <div className="rounded-lg bg-slate-950/50 border border-slate-800 py-2">
                    <div className="text-sm font-bold text-slate-100">{a.type}</div>
                    <div className="text-[10px] text-slate-500 uppercase">type</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-slate-700 hover:bg-slate-800/60"
                    onClick={() => toggleStatus(a)}
                  >
                    <PhoneCall className="h-3.5 w-3.5 mr-1.5" />
                    {a.status === 'active' ? 'Pause' : 'Activate'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                    onClick={() => remove(a.id, a.name)}
                    aria-label={`Delete ${a.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create a new AI agent</DialogTitle>
            <DialogDescription>Agents go live in draft mode. Configure the prompt, then activate.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto vp-scroll pr-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="agent-name">Name</Label>
                <Input id="agent-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Aria" className="bg-slate-950/60 border-slate-700" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="agent-role">Role</Label>
                <Input id="agent-role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="e.g. Sales Qualifier" className="bg-slate-950/60 border-slate-700" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Agent type</Label>
              <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                <SelectTrigger className="bg-slate-950/60 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="natural">Natural — open-ended LLM conversation</SelectItem>
                  <SelectItem value="flow">Flow — scripted branching call flow</SelectItem>
                  <SelectItem value="inbound">Inbound — 24/7 receptionist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="agent-desc">Description</Label>
              <Textarea id="agent-desc" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="What this agent does…" className="bg-slate-950/60 border-slate-700 min-h-20" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="agent-prompt">System prompt</Label>
              <Textarea id="agent-prompt" value={form.systemPrompt} onChange={(e) => setForm((f) => ({ ...f, systemPrompt: e.target.value }))} placeholder="You are… Ask about… Book…" className="bg-slate-950/60 border-slate-700 min-h-24 font-mono text-xs" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="border-slate-700" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={create}>
              <Bot className="h-4 w-4 mr-1.5" /> Create agent
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
