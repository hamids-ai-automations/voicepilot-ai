import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VoicePilot AI — AI Voice Calling Agents & Lead Intelligence',
    short_name: 'VoicePilot AI',
    description:
      'Open-source AI voice calling platform for automated outbound campaigns, 24/7 inbound reception, RAG knowledge answers, and real-time lead scoring.',
    start_url: '/',
    display: 'standalone',
    background_color: '#020617',
    theme_color: '#052e1b',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
