import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('demo1234', 12)

  const user = await prisma.user.upsert({
    where: { email: 'demo@linkboard.io' },
    update: {},
    create: {
      name: 'Alex Chen',
      email: 'demo@linkboard.io',
      username: 'alexchen',
      password,
      bio: 'Digital creator & designer. Building cool things on the internet.',
      plan: 'pro',
      profile: {
        create: {
          bgColor: '#0f172a',
          textColor: '#f8fafc',
          buttonColor: '#6366f1',
          buttonTextColor: '#ffffff',
          buttonStyle: 'rounded',
        },
      },
      links: {
        create: [
          { title: 'Portfolio Website', url: 'https://alexchen.design', position: 0 },
          { title: 'Latest YouTube Video', url: 'https://youtube.com/@alexchen', position: 1 },
          { title: 'Follow me on Twitter', url: 'https://twitter.com/alexchen', position: 2 },
          { title: 'Join my Newsletter', url: 'https://newsletter.alexchen.design', position: 3 },
          { title: 'Buy me a Coffee', url: 'https://buymeacoffee.com/alexchen', position: 4 },
        ],
      },
    },
  })

  console.log(`Seeded demo user: ${user.email} (password: demo1234)`)
  console.log(`Profile page: http://localhost:3099/${user.username}`)
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
    process.exit(1)
  })
