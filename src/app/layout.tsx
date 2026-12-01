import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LinkBoard - Your Links. Your Brand. One Page.',
  description:
    'Create a beautiful, customizable link-in-bio page in seconds. Share it everywhere. Track every click. Grow your audience.',
  keywords: ['link in bio', 'bio link', 'linktree alternative', 'link page builder'],
  openGraph: {
    title: 'LinkBoard - Your Links. Your Brand. One Page.',
    description: 'Create a beautiful link-in-bio page in seconds.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
