import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

interface TTSProvider {
  audio: {
    tts: {
      create: (args: {
        input: string
        voice: string
        speed: number
        response_format: string
        stream: boolean
      }) => Promise<Response>
    }
  }
}

/**
 * Loads the text-to-speech provider (z-ai-web-dev-sdk) when available in this
 * environment. When self-hosting the open-source repo without a provider, the
 * client automatically falls back to the browser's built-in speech synthesis.
 */
async function loadProvider(): Promise<TTSProvider | null> {
  try {
    const runtimeImport = new Function('m', 'return import(m)') as (m: string) => Promise<Record<string, unknown>>
    const mod = await runtimeImport('z-ai-web-dev-sdk')
    const ZAI = (mod.default ?? mod) as { create: () => Promise<TTSProvider> }
    return await ZAI.create()
  } catch {
    return null
  }
}

// POST /api/voice - text-to-speech for the simulated voice call
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const text = String(body.text || '').trim()

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    const zai = await loadProvider()

    if (!zai) {
      // No TTS provider configured — the client falls back to speech synthesis
      return NextResponse.json(
        { error: 'No TTS provider configured', fallback: 'browser-speech' },
        { status: 501 },
      )
    }

    // TTS limit: 1024 chars per request - trim if needed
    const clipped = text.slice(0, 1000)

    const response = await zai.audio.tts.create({
      input: clipped,
      voice: 'xiaochen',
      speed: 1.0,
      response_format: 'wav',
      stream: false,
    })

    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(new Uint8Array(arrayBuffer))

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Content-Length': buffer.length.toString(),
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('TTS error:', error)
    return NextResponse.json(
      { error: 'Failed to synthesize voice', fallback: 'browser-speech' },
      { status: 500 },
    )
  }
}
