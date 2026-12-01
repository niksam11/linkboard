import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

async function getUserId() {
  const session = await getServerSession(authOptions)
  return (session?.user as any)?.id as string | undefined
}

export async function GET() {
  const userId = await getUserId()
  if (!userId) return NextResponse.json([], { status: 401 })

  const links = await prisma.link.findMany({
    where: { userId },
    orderBy: { position: 'asc' },
  })
  return NextResponse.json(links)
}

export async function POST(request: Request) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { title, url } = await request.json()
  if (!title || !url) {
    return NextResponse.json({ error: 'Title and URL are required' }, { status: 400 })
  }

  const count = await prisma.link.count({ where: { userId } })

  const link = await prisma.link.create({
    data: { title, url, userId, position: count },
  })
  return NextResponse.json(link, { status: 201 })
}

export async function PATCH(request: Request) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { id, ...data } = body

  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  await prisma.link.updateMany({ where: { id, userId }, data })
  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  await prisma.link.deleteMany({ where: { id, userId } })
  return NextResponse.json({ ok: true })
}
