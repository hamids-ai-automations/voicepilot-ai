'use client'

import { useCallback, useEffect, useState } from 'react'
import { Landing } from './landing'
import { Dashboard } from './dashboard'

export type AppView =
  | 'landing'
  | 'overview'
  | 'agents'
  | 'campaigns'
  | 'contacts'
  | 'calls'
  | 'knowledge'
  | 'analytics'
  | 'billing'
  | 'settings'

const VALID_VIEWS = new Set([
  'landing',
  'overview',
  'agents',
  'campaigns',
  'contacts',
  'calls',
  'knowledge',
  'analytics',
  'billing',
  'settings',
])

const VIEW_TITLES: Record<AppView, string> = {
  landing: 'VoicePilot AI — AI Voice Calling Agents & Lead Intelligence',
  overview: 'Overview Dashboard | VoicePilot AI',
  agents: 'AI Voice Agents | VoicePilot AI',
  campaigns: 'Outbound Campaigns | VoicePilot AI',
  contacts: 'Contacts & Leads CRM | VoicePilot AI',
  calls: 'Call Log & Transcripts | VoicePilot AI',
  knowledge: 'RAG Knowledge Base | VoicePilot AI',
  analytics: 'Call Analytics | VoicePilot AI',
  billing: 'Billing & Credits | VoicePilot AI',
  settings: 'Workspace Settings | VoicePilot AI',
}

function viewFromHash(): AppView {
  if (typeof window === 'undefined') return 'landing'
  const raw = window.location.hash.replace(/^#\/?/, '')
  const base = raw.split('?')[0] || 'landing'
  return VALID_VIEWS.has(base) ? (base as AppView) : 'landing'
}

export function VoicePilotApp() {
  const [view, setView] = useState<AppView>('landing')

  useEffect(() => {
    const sync = () => setView(viewFromHash())
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.title = VIEW_TITLES[view]
  }, [view])

  const navigate = useCallback((next: AppView) => {
    window.location.hash = next === 'landing' ? '#/' : `#/${next}`
    setView(next)
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="dark vp-theme min-h-screen bg-slate-950 text-slate-100">
      {view === 'landing' ? (
        <Landing onLaunch={() => navigate('overview')} onNavigate={navigate} />
      ) : (
        <Dashboard view={view} onNavigate={navigate} />
      )}
    </div>
  )
}
