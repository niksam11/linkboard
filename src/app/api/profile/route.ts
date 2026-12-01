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
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const profile = await prisma.profile.findUnique({ where: { userId } })
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, bio: true, username: true, plan: true },
  })

  return NextResponse.json({ ...profile, user })
}

export async function PATCH(request: Request) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  const {
    name,
    bio,
    username,
    bgColor,
    textColor,
    buttonColor,
    buttonTextColor,
    buttonStyle,
    font,
    theme,
  } = body

  if (name !== undefined || bio !== undefined || username !== undefined) {
    if (username) {
      const existing = await prisma.user.findFirst({
        where: { username, NOT: { id: userId } },
      })
      if (existing) {
        return NextResponse.json(
          { error: 'That username is already taken' },
          { status: 409 },
        )
      }
    }

    await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name !== undefined && { name }),
        ...(bio !== undefined && { bio }),
        ...(username !== undefined && { username }),
      },
    })
  }

  const profileData: Record<string, string> = {}
  if (bgColor !== undefined) profileData.bgColor = bgColor
  if (textColor !== undefined) profileData.textColor = textColor
  if (buttonColor !== undefined) profileData.buttonColor = buttonColor
  if (buttonTextColor !== undefined) profileData.buttonTextColor = buttonTextColor
  if (buttonStyle !== undefined) profileData.buttonStyle = buttonStyle
  if (font !== undefined) profileData.font = font
  if (theme !== undefined) profileData.theme = theme

  if (Object.keys(profileData).length > 0) {
    await prisma.profile.upsert({
      where: { userId },
      create: { userId, ...profileData },
      update: profileData,
    })
  }

  return NextResponse.json({ ok: true })
}
