import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import ProfileView from '@/components/ProfileView'
import type { Metadata } from 'next'

type Props = { params: Promise<{ username: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  const user = await prisma.user.findUnique({ where: { username } })
  if (!user) return { title: 'Not Found' }
  return {
    title: `${user.name} | LinkBoard`,
    description: user.bio || `Check out ${user.name}'s links on LinkBoard`,
  }
}

export default async function UserProfilePage({ params }: Props) {
  const { username } = await params

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      links: { where: { active: true }, orderBy: { position: 'asc' } },
      profile: true,
    },
  })

  if (!user) notFound()

  const p = user.profile ?? {
    bgColor: '#ffffff',
    textColor: '#1e293b',
    buttonColor: '#6366f1',
    buttonTextColor: '#ffffff',
    buttonStyle: 'rounded',
  }

  return (
    <ProfileView
      data={{
        name: user.name,
        bio: user.bio,
        links: user.links.map((l) => ({ id: l.id, title: l.title, url: l.url })),
        bgColor: p.bgColor,
        textColor: p.textColor,
        buttonColor: p.buttonColor,
        buttonTextColor: p.buttonTextColor,
        buttonStyle: p.buttonStyle,
      }}
    />
  )
}
