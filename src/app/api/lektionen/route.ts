import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const lektionen = await db.lektion.findMany({
      include: {
        _count: {
          select: { vokabeln: true }
        }
      },
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(lektionen)
  } catch (error) {
    console.error('Fehler beim Laden der Lektionen:', error)
    return NextResponse.json({ error: 'Fehler beim Laden' }, { status: 500 })
  }
}
