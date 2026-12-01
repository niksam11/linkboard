import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const { name, email, username, password } = await request.json()

    if (!name || !email || !username || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (username.length < 3 || !/^[a-z0-9_-]+$/.test(username)) {
      return NextResponse.json(
        { error: 'Username must be 3+ characters, lowercase letters, numbers, hyphens, underscores only' },
        { status: 400 },
      )
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    })

    if (existing) {
      const field = existing.email === email ? 'email' : 'username'
      return NextResponse.json({ error: `That ${field} is already taken` }, { status: 409 })
    }

    const hashed = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        username,
        password: hashed,
        profile: { create: {} },
      },
    })

    return NextResponse.json({ id: user.id, username: user.username }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
