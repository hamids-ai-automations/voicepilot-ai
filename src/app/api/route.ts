import { NextResponse } from 'next/server'

// GET /api - health check
export async function GET() {
  return NextResponse.json({
    name: 'VoicePilot AI',
    version: '1.0.0',
    status: 'ok',
    developer: 'Muhammad Hamid',
    endpoints: [
      '/api/dashboard',
      '/api/agents',
      '/api/campaigns',
      '/api/contacts',
      '/api/calls',
      '/api/knowledge',
      '/api/analytics',
      '/api/plans',
      '/api/demo-call',
      '/api/voice',
    ],
  })
}
