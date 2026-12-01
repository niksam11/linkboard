'use client'

import { useEffect, useState } from 'react'

interface ProfileLink {
  id: string
  title: string
  url: string
}

interface ProfileData {
  name: string
  bio: string | null
  links: ProfileLink[]
  bgColor: string
  textColor: string
  buttonColor: string
  buttonTextColor: string
  buttonStyle: string
}

export default function ProfileView({ data }: { data: ProfileData }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setReady(true))
  }, [])

  const radius =
    data.buttonStyle === 'pill'
      ? '999px'
      : data.buttonStyle === 'sharp'
        ? '8px'
        : '16px'

  function trackClick(linkId: string) {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    }).catch(() => {})
  }

  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ backgroundColor: data.bgColor }}
    >
      {/* Animated gradient blobs */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full blur-[120px] animate-blob opacity-20"
        style={{ backgroundColor: data.buttonColor }}
      />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[450px] max-h-[450px] rounded-full blur-[120px] animate-blob-reverse opacity-15"
        style={{ backgroundColor: data.buttonColor }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] max-w-[600px] max-h-[400px] rounded-full blur-[140px] animate-pulse-soft opacity-10"
        style={{ backgroundColor: data.buttonColor }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto text-center py-12">
        {/* Avatar with glow ring */}
        <div
          className="relative w-28 h-28 mx-auto mb-5"
          style={{
            opacity: ready ? 1 : 0,
            transform: ready ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
            transition: `all 0.8s ${ease}`,
          }}
        >
          <div
            className="absolute -inset-1.5 rounded-full blur-md animate-pulse-soft"
            style={{
              background: `linear-gradient(135deg, ${data.buttonColor}, ${data.buttonColor}88)`,
            }}
          />
          <div
            className="relative w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl ring-[3px]"
            style={{ ringColor: `${data.bgColor}` }}
          >
            {data.name[0]?.toUpperCase()}
          </div>
        </div>

        {/* Name */}
        <h1
          className="text-2xl font-extrabold tracking-tight mb-1"
          style={{
            color: data.textColor,
            opacity: ready ? 1 : 0,
            transform: ready ? 'translateY(0)' : 'translateY(16px)',
            transition: `all 0.7s ${ease} 0.15s`,
          }}
        >
          {data.name}
        </h1>

        {/* Bio */}
        {data.bio && (
          <p
            className="text-sm max-w-xs mx-auto leading-relaxed"
            style={{
              color: data.textColor,
              opacity: ready ? 0.6 : 0,
              transform: ready ? 'translateY(0)' : 'translateY(16px)',
              transition: `all 0.7s ${ease} 0.25s`,
            }}
          >
            {data.bio}
          </p>
        )}

        <div className={data.bio ? 'mt-8' : 'mt-6'} />

        {/* Links */}
        <div className="space-y-3 px-1">
          {data.links.map((link, i) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick(link.id)}
              className="block w-full px-6 py-4 text-[15px] font-semibold text-center transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                backgroundColor: data.buttonColor,
                color: data.buttonTextColor,
                borderRadius: radius,
                boxShadow: ready
                  ? `0 4px 20px -4px ${data.buttonColor}50`
                  : 'none',
                opacity: ready ? 1 : 0,
                transform: ready ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.6s ${ease} ${350 + i * 100}ms, transform 0.6s ${ease} ${350 + i * 100}ms, box-shadow 0.3s ease, scale 0.2s ease`,
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  `0 8px 30px -4px ${data.buttonColor}70`
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  `0 4px 20px -4px ${data.buttonColor}50`
              }}
            >
              {link.title}
            </a>
          ))}
        </div>

        {data.links.length === 0 && (
          <p
            className="text-sm"
            style={{ color: data.textColor, opacity: 0.4 }}
          >
            No links yet
          </p>
        )}

        {/* Watermark */}
        <a
          href="/"
          className="inline-flex items-center gap-1.5 mt-14 text-xs font-medium transition-opacity hover:opacity-60"
          style={{
            color: data.textColor,
            opacity: ready ? 0.25 : 0,
            transition: `opacity 0.7s ${ease} ${400 + data.links.length * 100}ms`,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          LinkBoard
        </a>
      </div>
    </div>
  )
}
