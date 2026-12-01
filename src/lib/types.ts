// VoicePilot AI - shared types
// Author: Muhammad Hamid

export interface Agent {
  id: string
  name: string
  role: string
  type: 'natural' | 'flow' | 'inbound' | string
  status: 'draft' | 'active' | 'paused' | string
  description: string
  systemPrompt: string
  personality: string
  voice: string
  language: string
  model: string
  temperature: number
  callsHandled: number
  successRate: number
  createdAt: string
  _count?: { calls: number; campaigns: number }
}

export interface Campaign {
  id: string
  name: string
  goal: string
  status: 'draft' | 'scheduled' | 'running' | 'paused' | 'completed' | string
  agentId: string | null
  agent: Agent | null
  totalContacts: number
  callsCompleted: number
  qualified: number
  successRate: number
  scheduleStart: string | null
  createdAt: string
}

export interface Contact {
  id: string
  name: string
  phone: string
  email: string | null
  company: string | null
  tags: string
  leadScore: number
  status: 'new' | 'qualified' | 'nurture' | 'won' | 'lost' | string
  source: string
  lastContactedAt: string | null
  createdAt: string
  _count?: { calls: number }
}

export interface CallRecord {
  id: string
  direction: 'inbound' | 'outbound' | string
  status: 'completed' | 'no_answer' | 'missed' | 'in_progress' | string
  outcome: string
  sentiment: string
  leadScore: number
  durationSec: number
  summary: string
  transcript: string
  createdAt: string
  agent: Agent | null
  contact: Contact | null
  campaign: Campaign | null
}

export interface KnowledgeDoc {
  id: string
  title: string
  type: string
  sizeKb: number
  chunks: number
  status: 'processing' | 'indexed' | 'failed' | string
  createdAt: string
}

export interface Plan {
  id: string
  name: string
  priceMonthly: number
  priceYearly: number
  credits: number
  tagline: string
  features: string
  popular: boolean
  order: number
}

export interface DashboardData {
  stats: {
    totalCalls: number
    completedCalls: number
    activeCampaigns: number
    totalCampaigns: number
    totalContacts: number
    qualifiedLeads: number
    totalMinutes: number
    avgDuration: number
    connectRate: number
    avgLeadScore: number
  }
  series: Array<{ date: string; calls: number; minutes: number; leads: number }>
  byAgent: Array<{ name: string; calls: number; successRate: number }>
  recentCalls: CallRecord[]
  topLeads: Contact[]
}

export interface AnalyticsData {
  series: Array<{ date: string; calls: number; minutes: number; leads: number; cost: number }>
  outcomeBreakdown: Array<{ outcome: string; count: number }>
  sentimentBreakdown: Array<{ sentiment: string; count: number }>
  agentPerformance: Array<{ name: string; role: string; callsHandled: number; successRate: number; localCalls: number }>
  campaignPerformance: Array<{
    id: string
    name: string
    goal: string
    status: string
    agent: string
    totalContacts: number
    callsCompleted: number
    qualified: number
    successRate: number
  }>
  totals: { totalCost: number; totalMinutes: number; totalLeads: number; totalCalls: number }
}

export interface DemoTurn {
  reply: string
  leadScore: number
  sentiment: 'positive' | 'neutral' | 'negative' | string
  nextStep: string
}

export const DEVELOPER = {
  name: 'Muhammad Hamid',
  whatsapp: '+923167417135',
  whatsappDisplay: '+92 316 7417135',
  whatsappLink: 'https://wa.me/923167417135',
  github: 'https://github.com/hamids-ai-automations',
  repoUrl: 'https://github.com/hamids-ai-automations/voicepilot-ai',
  portfolio: 'https://marvis.web.app/',
}

export function formatDuration(sec: number): string {
  if (!sec) return '—'
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export function timeAgo(iso: string | null): string {
  if (!iso) return '—'
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return new Date(iso).toLocaleDateString()
}
