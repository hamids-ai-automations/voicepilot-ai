import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/contacts - list contacts (with optional ?status= filter)
export async function GET(req: NextRequest) {
  try {
    const status = req.nextUrl.searchParams.get('status')
    const contacts = await db.contact.findMany({
      where: status && status !== 'all' ? { status } : undefined,
      include: { _count: { select: { calls: true } } },
      orderBy: { leadScore: 'desc' },
    })
    return NextResponse.json(contacts)
  } catch (error) {
    console.error('Contacts API error:', error)
    return NextResponse.json({ error: 'Failed to load contacts' }, { status: 500 })
  }
}

// POST /api/contacts - add contact manually
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body.name || !body.phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
    }
    const contact = await db.contact.create({
      data: {
        name: String(body.name),
        phone: String(body.phone),
        email: body.email || null,
        company: body.company || null,
        tags: body.tags || '',
        leadScore: Number(body.leadScore) || 0,
        status: 'new',
        source: 'manual',
      },
    })
    return NextResponse.json(contact, { status: 201 })
  } catch (error) {
    console.error('Create contact error:', error)
    return NextResponse.json({ error: 'Failed to create contact' }, { status: 500 })
  }
}
