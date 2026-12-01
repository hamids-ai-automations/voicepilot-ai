'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { BookOpen, FileText, File, Upload, Trash2, CheckCircle2, Loader2 } from 'lucide-react'
import type { KnowledgeDoc } from '@/lib/types'
import { toast } from 'sonner'

const typeIcon = (t: string) => (t === 'pdf' ? File : t === 'md' ? FileText : File)

const statusBadge = (s: string) =>
  s === 'indexed' ? (
    <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
      <CheckCircle2 className="h-3 w-3 mr-1" /> indexed
    </Badge>
  ) : s === 'processing' ? (
    <Badge variant="outline" className="border-amber-500/40 bg-amber-500/10 text-amber-400">
      <Loader2 className="h-3 w-3 mr-1 animate-spin" /> indexing
    </Badge>
  ) : (
    <Badge variant="outline" className="border-rose-500/40 bg-rose-500/10 text-rose-400">failed</Badge>
  )

export function KnowledgeView() {
  const [docs, setDocs] = useState<KnowledgeDoc[] | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState('')

  const load = () =>
    fetch('/api/knowledge')
      .then((r) => r.json())
      .then(setDocs)
      .catch(() => {})

  useEffect(() => {
    load()
    const t = setInterval(load, 4000) // refresh to pick up indexing status
    return () => clearInterval(t)
  }, [])

  async function upload() {
    if (!title.trim()) {
      toast.error('Give the document a name')
      return
    }
    await fetch('/api/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.includes('.') ? title : `${title}.pdf`, type: 'pdf', sizeKb: 320 + Math.floor(Math.random() * 900) }),
    })
    toast.success('Document uploaded — indexing in progress')
    setDialogOpen(false)
    setTitle('')
    load()
  }

  async function remove(id: string, name: string) {
    await fetch(`/api/knowledge/${id}`, { method: 'DELETE' })
    toast.success(`${name} removed`)
    load()
  }

  if (!docs) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-36 rounded-2xl bg-slate-800/60" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          {docs.length} documents · {docs.reduce((a, d) => a + d.chunks, 0)} indexed chunks powering grounded answers
        </p>
        <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={() => setDialogOpen(true)}>
          <Upload className="h-4 w-4 mr-1.5" /> Upload document
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {docs.map((d) => {
          const Icon = typeIcon(d.type)
          return (
            <Card key={d.id} className="bg-slate-900/50 border-slate-800 hover:border-emerald-500/30 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  {statusBadge(d.status)}
                </div>
                <div className="mt-4 font-medium text-sm truncate" title={d.title}>{d.title}</div>
                <div className="mt-1 text-xs text-slate-500">
                  {d.sizeKb.toLocaleString()} KB · {d.chunks} chunks · RAG-enabled
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-4 w-full border-rose-500/25 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                  onClick={() => remove(d.id, d.title)}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Remove
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-5 text-sm text-slate-400">
        <BookOpen className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
        <p>
          Upload pricing sheets, FAQs, playbooks and policies. VoicePilot chunks, embeds and indexes
          them so agents answer with your facts — not hallucinations.
        </p>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload a knowledge document</DialogTitle>
            <DialogDescription>Name the file — the indexing pipeline does the rest.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-1">
            <Label htmlFor="doc-title">Document name</Label>
            <Input
              id="doc-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Product Playbook 2025.pdf"
              className="bg-slate-950/60 border-slate-700"
              onKeyDown={(e) => e.key === 'Enter' && upload()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" className="border-slate-700" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={upload}>
              <Upload className="h-4 w-4 mr-1.5" /> Upload & index
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
