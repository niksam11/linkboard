'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Loader2, Check, Paintbrush } from 'lucide-react'

const themes = [
  {
    name: 'Minimal',
    bg: '#ffffff',
    text: '#1e293b',
    btn: '#1e293b',
    btnText: '#ffffff',
  },
  {
    name: 'Dark',
    bg: '#0f172a',
    text: '#f8fafc',
    btn: '#6366f1',
    btnText: '#ffffff',
  },
  {
    name: 'Indigo',
    bg: '#eef2ff',
    text: '#312e81',
    btn: '#6366f1',
    btnText: '#ffffff',
  },
  {
    name: 'Ocean',
    bg: '#0c4a6e',
    text: '#ffffff',
    btn: '#38bdf8',
    btnText: '#0c4a6e',
  },
  {
    name: 'Sunset',
    bg: '#fef3c7',
    text: '#92400e',
    btn: '#f59e0b',
    btnText: '#ffffff',
  },
  {
    name: 'Forest',
    bg: '#064e3b',
    text: '#ffffff',
    btn: '#34d399',
    btnText: '#064e3b',
  },
  {
    name: 'Rose',
    bg: '#fff1f2',
    text: '#9f1239',
    btn: '#f43f5e',
    btnText: '#ffffff',
  },
  {
    name: 'Slate',
    bg: '#1e293b',
    text: '#e2e8f0',
    btn: '#e2e8f0',
    btnText: '#1e293b',
  },
]

interface Profile {
  bgColor: string
  textColor: string
  buttonColor: string
  buttonTextColor: string
  buttonStyle: string
  font: string
}

const defaultProfile: Profile = {
  bgColor: '#ffffff',
  textColor: '#1e293b',
  buttonColor: '#6366f1',
  buttonTextColor: '#ffffff',
  buttonStyle: 'rounded',
  font: 'Inter',
}

export default function AppearancePage() {
  const { data: session } = useSession()
  const [profile, setProfile] = useState<Profile>(defaultProfile)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => (r.ok ? r.json() : defaultProfile))
      .then((data) => setProfile({ ...defaultProfile, ...data }))
      .finally(() => setLoading(false))
  }, [])

  function applyTheme(t: (typeof themes)[number]) {
    setProfile((p) => ({
      ...p,
      bgColor: t.bg,
      textColor: t.text,
      buttonColor: t.btn,
      buttonTextColor: t.btnText,
    }))
    setSaved(false)
  }

  async function save() {
    setSaving(true)
    setSaved(false)
    await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const previewRadius =
    profile.buttonStyle === 'pill'
      ? '999px'
      : profile.buttonStyle === 'sharp'
        ? '4px'
        : '10px'

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px] text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appearance</h1>
          <p className="text-slate-500 mt-1">
            Customize how your page looks
          </p>
        </div>
        <button
          onClick={save}
          disabled={saving}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
            saved
              ? 'bg-emerald-500 text-white'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-200'
          } disabled:opacity-50`}
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saved ? (
            <Check className="w-4 h-4" />
          ) : (
            <Paintbrush className="w-4 h-4" />
          )}
          {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Controls */}
        <div className="flex-1 max-w-2xl space-y-8">
          {/* Themes */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              Themes
            </h2>
            <div className="grid grid-cols-4 gap-3">
              {themes.map((t) => {
                const isActive =
                  profile.bgColor === t.bg && profile.buttonColor === t.btn
                return (
                  <button
                    key={t.name}
                    onClick={() => applyTheme(t)}
                    className={`rounded-xl p-3 border-2 transition-all text-left hover:scale-[1.02] active:scale-[0.98] ${
                      isActive
                        ? 'border-indigo-500 shadow-md shadow-indigo-100'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div
                      className="w-full h-16 rounded-lg mb-2 flex flex-col items-center justify-center gap-1.5 relative overflow-hidden"
                      style={{ backgroundColor: t.bg }}
                    >
                      <div
                        className="w-5 h-5 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${t.btn}, ${t.btn}88)`,
                        }}
                      />
                      <div
                        className="w-12 h-2 rounded-full"
                        style={{ backgroundColor: t.btn }}
                      />
                      <div
                        className="w-10 h-2 rounded-full opacity-50"
                        style={{ backgroundColor: t.btn }}
                      />
                      {isActive && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-700">
                      {t.name}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Colors */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              Custom Colors
            </h2>
            <div className="grid grid-cols-2 gap-5">
              {(
                [
                  { label: 'Background', key: 'bgColor' as const },
                  { label: 'Text', key: 'textColor' as const },
                  { label: 'Button', key: 'buttonColor' as const },
                  { label: 'Button Text', key: 'buttonTextColor' as const },
                ] as const
              ).map((c) => (
                <div key={c.key}>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">
                    {c.label}
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <input
                        type="color"
                        value={profile[c.key]}
                        onChange={(e) => {
                          setProfile((p) => ({
                            ...p,
                            [c.key]: e.target.value,
                          }))
                          setSaved(false)
                        }}
                        className="w-10 h-10 rounded-xl border-2 border-slate-100 cursor-pointer appearance-none bg-transparent [&::-webkit-color-swatch-wrapper]:p-0.5 [&::-webkit-color-swatch]:rounded-lg [&::-webkit-color-swatch]:border-0"
                      />
                    </div>
                    <input
                      type="text"
                      value={profile[c.key]}
                      onChange={(e) => {
                        setProfile((p) => ({
                          ...p,
                          [c.key]: e.target.value,
                        }))
                        setSaved(false)
                      }}
                      className="flex-1 px-3 py-2.5 rounded-xl border border-slate-100 text-sm font-mono text-slate-700 bg-slate-50/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-300 transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Button Style */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              Button Style
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'rounded', label: 'Rounded', radius: '12px' },
                { value: 'pill', label: 'Pill', radius: '999px' },
                { value: 'sharp', label: 'Sharp', radius: '4px' },
              ].map((s) => {
                const isActive = profile.buttonStyle === s.value
                return (
                  <button
                    key={s.value}
                    onClick={() => {
                      setProfile((p) => ({ ...p, buttonStyle: s.value }))
                      setSaved(false)
                    }}
                    className={`p-4 border-2 transition-all text-center ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-50/50 shadow-sm'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                    style={{ borderRadius: '16px' }}
                  >
                    <div
                      className="w-full h-8 mb-2 mx-auto"
                      style={{
                        backgroundColor: isActive
                          ? '#6366f1'
                          : '#e2e8f0',
                        borderRadius: s.radius,
                      }}
                    />
                    <p
                      className={`text-xs font-semibold ${isActive ? 'text-indigo-700' : 'text-slate-500'}`}
                    >
                      {s.label}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="hidden lg:block w-[300px] flex-shrink-0">
          <div className="sticky top-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">
              Live Preview
            </p>
            <div className="mx-auto w-[260px] rounded-[40px] bg-slate-900 p-3 shadow-2xl shadow-slate-300">
              <div className="relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-b-2xl z-10" />
                <div
                  className="rounded-[30px] overflow-hidden flex flex-col items-center px-4 pt-10 pb-6"
                  style={{
                    backgroundColor: profile.bgColor,
                    minHeight: '480px',
                    fontFamily: profile.font,
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold mb-2 shadow-lg">
                    {session?.user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <p
                    className="font-bold text-xs"
                    style={{ color: profile.textColor }}
                  >
                    {session?.user?.name || 'Your Name'}
                  </p>
                  <p
                    className="text-[10px] mt-0.5 opacity-50 mb-5"
                    style={{ color: profile.textColor }}
                  >
                    Your bio goes here
                  </p>

                  {['Link One', 'Link Two', 'Link Three'].map((label) => (
                    <div
                      key={label}
                      className="w-full px-4 py-2.5 mb-2 text-[10px] font-semibold text-center"
                      style={{
                        backgroundColor: profile.buttonColor,
                        color: profile.buttonTextColor,
                        borderRadius: previewRadius,
                        boxShadow: `0 2px 8px -2px ${profile.buttonColor}40`,
                      }}
                    >
                      {label}
                    </div>
                  ))}

                  <p
                    className="mt-auto pt-6 text-[8px] opacity-20"
                    style={{ color: profile.textColor }}
                  >
                    linkboard.io
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
