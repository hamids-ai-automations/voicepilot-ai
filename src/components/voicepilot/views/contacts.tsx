'use client'

import { useEffect, useMemo, useState } from 'react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Users, Plus, Upload } from 'lucide-react'
import type { Contact } from '@/lib/types'
import { timeAgo } from '@/lib/types'
import { toast } from 'sonner'

const leadStatusStyle: Record<string, string> = {
  qualified: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  won: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  nurture: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  new: 'border-slate-600 bg-slate-800/60 text-slate-400',
  lost: 'border-rose-500/40 bg-rose-500/10 text-rose-400',
}

const FILTERS = ['all', 'new', 'qualified', 'nurture', 'won', 'lost'] as const

export function ContactsView() {
  const [contacts, setContacts] = useState<Contact[] | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '' })

  const load = () =>
    fetch('/api/contacts')
      .then((r) => r.json())
      .then(setContacts)
      .catch(() => {})

  useEffect(() => {
    load()
  }, [])

  const filtered = useMemo(
    () => (contacts ?? []).filter((c) => filter === 'all' || c.status === filter),
    [contacts, filter],
  )

  async function setStatus(contact: Contact, status: string) {
    await fetch(`/api/contacts/${contact.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    toast.success(`${contact.name} marked as ${status}`)
    load()
  }

  async function addContact() {
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Name and phone are required')
      return
    }
    await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    toast.success(`${form.name} added to contacts`)
    setDialogOpen(false)
    setForm({ name: '', phone: '', email: '', company: '' })
    load()
  }

  if (!contacts) {
    return <Skeleton className="h-96 rounded-2xl bg-slate-800/60" />
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400'
                  : 'border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-500'
              }`}
            >
              {f} {f !== 'all' && `(${contacts.filter((c) => c.status === f).length})`}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 hover:bg-slate-800/60"
            onClick={() => toast.info('CSV import drops contacts straight into the campaign queue.')}
          >
            <Upload className="h-4 w-4 mr-1.5" /> Import CSV
          </Button>
          <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-1.5" /> Add contact
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden">
        <div className="max-h-[70vh] overflow-y-auto vp-scroll">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="text-slate-400">Contact</TableHead>
                <TableHead className="text-slate-400 hidden md:table-cell">Company</TableHead>
                <TableHead className="text-slate-400">Lead score</TableHead>
                <TableHead className="text-slate-400 hidden sm:table-cell">Status</TableHead>
                <TableHead className="text-slate-400 hidden lg:table-cell">Last contacted</TableHead>
                <TableHead className="text-slate-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id} className="border-slate-800/70">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-emerald-400">
                        {c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{c.name}</div>
                        <div className="text-xs text-slate-500 truncate">{c.phone}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="text-sm">{c.company ?? '—'}</div>
                    {c.tags && (
                      <div className="mt-0.5 flex flex-wrap gap-1">
                        {c.tags.split(',').slice(0, 2).map((t) => (
                          <span key={t} className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400">
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold ${c.leadScore >= 70 ? 'text-emerald-400' : c.leadScore >= 45 ? 'text-amber-400' : 'text-slate-500'}`}>
                        {c.leadScore}
                      </span>
                      <div className="h-1.5 w-12 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${c.leadScore >= 70 ? 'bg-emerald-500' : c.leadScore >= 45 ? 'bg-amber-500' : 'bg-slate-600'}`}
                          style={{ width: `${c.leadScore}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className={leadStatusStyle[c.status] ?? leadStatusStyle.new}>
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-xs text-slate-500">{timeAgo(c.lastContactedAt)}</TableCell>
                  <TableCell className="text-right">
                    <Select value={c.status} onValueChange={(v) => setStatus(c, v)}>
                      <SelectTrigger className="ml-auto h-8 w-28 bg-slate-950/60 border-slate-700 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-700">
                        <SelectItem value="new">new</SelectItem>
                        <SelectItem value="qualified">qualified</SelectItem>
                        <SelectItem value="nurture">nurture</SelectItem>
                        <SelectItem value="won">won</SelectItem>
                        <SelectItem value="lost">lost</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-slate-800 px-4 py-3 text-xs text-slate-500 flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-emerald-400" />
          {filtered.length} contacts · lead scores update automatically after every AI call
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add a contact</DialogTitle>
            <DialogDescription>New contacts start with a neutral lead score of 0.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="c-name">Name</Label>
                <Input id="c-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="bg-slate-950/60 border-slate-700" placeholder="Jane Cooper" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-phone">Phone</Label>
                <Input id="c-phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="bg-slate-950/60 border-slate-700" placeholder="+1 555 000 1234" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="c-email">Email (optional)</Label>
                <Input id="c-email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="bg-slate-950/60 border-slate-700" placeholder="jane@co.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-company">Company (optional)</Label>
                <Input id="c-company" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} className="bg-slate-950/60 border-slate-700" placeholder="Co & Co" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="border-slate-700" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold" onClick={addContact}>Add contact</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
