'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LiveCall } from './live-call'
import { DEVELOPER } from '@/lib/types'
import type { AppView } from './app'
import { OverviewView } from './views/overview'
import { AgentsView } from './views/agents'
import { CampaignsView } from './views/campaigns'
import { ContactsView } from './views/contacts'
import { CallsView } from './views/calls'
import { KnowledgeView } from './views/knowledge'
import { AnalyticsView } from './views/analytics'
import { BillingView } from './views/billing'
import { SettingsView } from './views/settings'
import {
  PhoneCall,
  LayoutDashboard,
  Bot,
  Megaphone,
  Users,
  Phone,
  BookOpen,
  BarChart3,
  CreditCard,
  Settings,
  MessageCircle,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

interface DashboardProps {
  view: AppView
  onNavigate: (view: AppView) => void
}

const NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'agents', label: 'AI Agents', icon: Bot },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'contacts', label: 'Contacts & Leads', icon: Users },
  { id: 'calls', label: 'Call Log', icon: Phone },
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const

const TITLES: Record<string, { title: string; sub: string }> = {
  overview: { title: 'Overview', sub: 'Your workspace at a glance' },
  agents: { title: 'AI Agents', sub: 'Create, configure and monitor your voice agents' },
  campaigns: { title: 'Campaigns', sub: 'Launch and manage automated calling campaigns' },
  contacts: { title: 'Contacts & Leads', sub: 'Every prospect, scored and segmented by AI' },
  calls: { title: 'Call Log', sub: 'Transcripts, outcomes and sentiment for every call' },
  knowledge: { title: 'Knowledge Base', sub: 'Documents your agents answer from' },
  analytics: { title: 'Analytics', sub: 'Performance trends across agents and campaigns' },
  billing: { title: 'Billing', sub: 'Plans, credits and usage' },
  settings: { title: 'Settings', sub: 'Workspace, integrations and API access' },
}

export function Dashboard({ view, onNavigate }: DashboardProps) {
  const [callOpen, setCallOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const meta = TITLES[view] ?? TITLES.overview

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-0 z-40 h-screen w-64 shrink-0 border-r border-slate-800/60 bg-slate-900/50 backdrop-blur flex flex-col transition-transform lg:translate-x-0 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label="Dashboard navigation"
        >
          <div className="h-16 flex items-center gap-2.5 px-5 border-b border-slate-800/60">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
              <PhoneCall className="h-4.5 w-4.5" />
            </span>
            <span className="font-bold tracking-tight">VoicePilot <span className="text-emerald-400">AI</span></span>
            <button className="ml-auto lg:hidden text-slate-400" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-3 space-y-1 vp-scroll">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id as AppView)
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  view === item.id
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                }`}
                aria-current={view === item.id ? 'page' : undefined}
              >
                <item.icon className="h-4.5 w-4.5" />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-slate-800/60 space-y-3">
            <a
              href={DEVELOPER.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp {DEVELOPER.whatsappDisplay}
            </a>
            <button
              onClick={() => onNavigate('landing')}
              className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Back to website
            </button>
          </div>
        </aside>

        {/* Mobile menu backdrop */}
        {menuOpen && (
          <div className="fixed inset-0 z-30 bg-slate-950/70 lg:hidden" onClick={() => setMenuOpen(false)} aria-hidden="true" />
        )}

        {/* Main */}
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 h-16 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur flex items-center gap-3 px-4 sm:px-6">
            <button className="lg:hidden text-slate-300" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold truncate">{meta.title}</h1>
              <p className="text-xs text-slate-500 truncate">{meta.sub}</p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <Badge variant="outline" className="hidden sm:inline-flex border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                4,312 credits left
              </Badge>
              <Button
                size="sm"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold"
                onClick={() => setCallOpen(true)}
              >
                <Phone className="h-4 w-4 mr-1.5" /> Test call
              </Button>
              <span className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-emerald-400">
                MH
              </span>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {view === 'overview' && <OverviewView />}
            {view === 'agents' && <AgentsView />}
            {view === 'campaigns' && <CampaignsView />}
            {view === 'contacts' && <ContactsView />}
            {view === 'calls' && <CallsView />}
            {view === 'knowledge' && <KnowledgeView />}
            {view === 'analytics' && <AnalyticsView />}
            {view === 'billing' && <BillingView />}
            {view === 'settings' && <SettingsView />}
          </main>
        </div>
      </div>

      <LiveCall open={callOpen} onOpenChange={setCallOpen} />
    </div>
  )
}
