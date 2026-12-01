'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { MessageCircle, Copy, KeyRound, Building2 } from 'lucide-react'
import { DEVELOPER } from '@/lib/types'
import { toast } from 'sonner'

const INTEGRATIONS = [
  { name: 'Slack', desc: 'Post call summaries to channels', on: true },
  { name: 'HubSpot CRM', desc: 'Sync contacts and lead scores', on: true },
  { name: 'Google Calendar', desc: 'Book agent-set meetings', on: false },
  { name: 'Zapier', desc: 'Automate 6,000+ apps', on: false },
  { name: 'Webhooks', desc: 'Real-time call events to any URL', on: true },
  { name: 'Twilio', desc: 'Bring your own phone numbers', on: false },
]

export function SettingsView() {
  const [workName, setWorkName] = useState('Acme Growth Team')
  const [senderId, setSenderId] = useState('+1 555 010 2030')
  const [integrations, setIntegrations] = useState(INTEGRATIONS)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Building2 className="h-4.5 w-4.5 text-emerald-400" /> Workspace
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 border border-slate-700">
              <AvatarFallback className="bg-emerald-500/10 text-emerald-400 font-bold">MH</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">{DEVELOPER.name}</div>
              <div className="text-xs text-slate-500">Workspace owner · Admin</div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ws-name">Workspace name</Label>
            <Input id="ws-name" value={workName} onChange={(e) => setWorkName(e.target.value)} className="bg-slate-950/60 border-slate-700" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sender-id">Default caller ID</Label>
            <Input id="sender-id" value={senderId} onChange={(e) => setSenderId(e.target.value)} className="bg-slate-950/60 border-slate-700" />
          </div>
          <Button
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold"
            onClick={() => toast.success('Workspace settings saved')}
          >
            Save changes
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <KeyRound className="h-4.5 w-4.5 text-emerald-400" /> API access
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Live API key</Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value="vp_live_7f3a91c2e8b64d05af2c6e19"
                className="font-mono text-xs bg-slate-950/60 border-slate-700"
              />
              <Button
                size="icon"
                variant="outline"
                className="shrink-0 border-slate-700 hover:bg-slate-800/60"
                onClick={() => {
                  navigator.clipboard?.writeText('vp_live_7f3a91c2e8b64d05af2c6e19').catch(() => {})
                  toast.success('API key copied to clipboard')
                }}
                aria-label="Copy API key"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              Use the REST API to trigger calls, fetch transcripts and stream events.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 font-mono text-[11px] leading-relaxed text-slate-400 overflow-x-auto">
            <div className="text-emerald-400">POST</div>
            <div className="mb-2">/api/demo-call</div>
            <pre className="whitespace-pre-wrap">{`{
  "messages": [
    { "role": "customer", "content": "Hi, I need a demo" }
  ]
}`}</pre>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/50 border-slate-800 lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Integrations</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {integrations.map((it, i) => (
            <div key={it.name} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3">
              <div className="min-w-0">
                <div className="text-sm font-medium">{it.name}</div>
                <div className="text-xs text-slate-500 truncate">{it.desc}</div>
              </div>
              <Switch
                checked={it.on}
                onCheckedChange={(v) => {
                  setIntegrations((list) => list.map((x, xi) => (xi === i ? { ...x, on: v } : x)))
                  toast.success(`${it.name} ${v ? 'connected' : 'disconnected'}`)
                }}
                aria-label={`Toggle ${it.name}`}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-slate-900/50 border-emerald-500/30 lg:col-span-2">
        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <div className="font-semibold flex items-center gap-2">
              Need a custom feature or deployment? <Badge variant="outline" className="border-emerald-500/40 text-emerald-400">Pro services</Badge>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              {DEVELOPER.name} builds custom voice AI solutions — from white-label deployments to custom agent pipelines.
            </p>
          </div>
          <Button
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold shrink-0"
            onClick={() => window.open(DEVELOPER.whatsappLink, '_blank')}
          >
            <MessageCircle className="h-4 w-4 mr-1.5" /> WhatsApp {DEVELOPER.whatsappDisplay}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
