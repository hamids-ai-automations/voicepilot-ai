import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/knowledge - knowledge base documents
export async function GET() {
  try {
    const docs = await db.knowledgeDoc.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json(docs)
  } catch (error) {
    console.error('Knowledge API error:', error)
    return NextResponse.json({ error: 'Failed to load knowledge base' }, { status: 500 })
  }
}

// POST /api/knowledge - upload knowledge document (metadata)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body.title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }
    const doc = await db.knowledgeDoc.create({
      data: {
        title: String(body.title),
        type: body.type || 'pdf',
        sizeKb: Number(body.sizeKb) || 0,
        chunks: 0,
        status: 'processing',
      },
    })
    // Simulate indexing pipeline completion
    setTimeout(async () => {
      try {
        await db.knowledgeDoc.update({
          where: { id: doc.id },
          data: { status: 'indexed', chunks: 24 + Math.floor(Math.random() * 80) },
        })
      } catch {
        /* ignore */
      }
    }, 2500)
    return NextResponse.json(doc, { status: 201 })
  } catch (error) {
    console.error('Create knowledge doc error:', error)
    return NextResponse.json({ error: 'Failed to create document' }, { status: 500 })
  }
}
