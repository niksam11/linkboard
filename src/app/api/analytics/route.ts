import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userLinks = await prisma.link.findMany({
    where: { userId },
    select: { id: true, title: true },
  })

  const linkIds = userLinks.map((l) => l.id)

  if (linkIds.length === 0) {
    return NextResponse.json({
      totalClicks: 0,
      clicksToday: 0,
      clicksThisWeek: 0,
      topLinks: [],
      recentClicks: [],
    })
  }

  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfWeek = new Date(startOfDay)
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())

  const [totalClicks, clicksToday, clicksThisWeek, clicksByLink, recentRaw] =
    await Promise.all([
      prisma.click.count({ where: { linkId: { in: linkIds } } }),
      prisma.click.count({
        where: { linkId: { in: linkIds }, timestamp: { gte: startOfDay } },
      }),
      prisma.click.count({
        where: { linkId: { in: linkIds }, timestamp: { gte: startOfWeek } },
      }),
      prisma.click.groupBy({
        by: ['linkId'],
        where: { linkId: { in: linkIds } },
        _count: { linkId: true },
        orderBy: { _count: { linkId: 'desc' } },
        take: 10,
      }),
      prisma.click.findMany({
        where: { linkId: { in: linkIds } },
        orderBy: { timestamp: 'desc' },
        take: 20,
        include: { link: { select: { title: true } } },
      }),
    ])

  const topLinks = clicksByLink.map((c) => ({
    title: userLinks.find((l) => l.id === c.linkId)?.title || 'Unknown',
    clicks: c._count.linkId,
  }))

  const recentClicks = recentRaw.map((c) => ({
    linkTitle: c.link.title,
    timestamp: c.timestamp.toISOString(),
    device: c.device || '',
    country: c.country || '',
  }))

  return NextResponse.json({
    totalClicks,
    clicksToday,
    clicksThisWeek,
    topLinks,
    recentClicks,
  })
}

export async function POST(request: Request) {
  try {
    const { linkId } = await request.json()
    if (!linkId) return NextResponse.json({ ok: false }, { status: 400 })

    const link = await prisma.link.findUnique({ where: { id: linkId } })
    if (!link) return NextResponse.json({ ok: false }, { status: 404 })

    const ua = request.headers.get('user-agent') || ''
    const device = /mobile|android|iphone/i.test(ua) ? 'Mobile' : 'Desktop'
    const browser = /edg/i.test(ua)
      ? 'Edge'
      : /chrome/i.test(ua)
        ? 'Chrome'
        : /firefox/i.test(ua)
          ? 'Firefox'
          : /safari/i.test(ua)
            ? 'Safari'
            : 'Other'

    await prisma.click.create({ data: { linkId, device, browser } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
