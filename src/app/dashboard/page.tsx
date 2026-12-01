'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import {
  Plus,
  Trash2,
  ExternalLink,
  GripVertical,
  Eye,
  EyeOff,
  Loader2,
  Link as LinkIcon,
  MousePointerClick,
} from 'lucide-react'

interface LinkItem {
  id: string
  title: string
  url: string
  active: boolean
  position: number
}

interface ProfileData {
  bgColor: string
  textColor: string
  buttonColor: string
  buttonTextColor: string
  buttonStyle: string
  user?: { name: string; bio: string | null; username: string }
}

const defaultProfile: ProfileData = {
  bgColor: '#ffffff',
  textColor: '#1e293b',
  buttonColor: '#6366f1',
  buttonTextColor: '#ffffff',
  buttonStyle: 'rounded',
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [links, setLinks] = useState<LinkItem[]>([])
  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch('/api/links').then((r) => (r.ok ? r.json() : [])),
      fetch('/api/profile').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([linksData, profileData]) => {
        setLinks(linksData)
        if (profileData) setProfile({ ...defaultProfile, ...profileData })
      })
      .finally(() => setLoading(false))
  }, [])

  async function addLink(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, url }),
      })
      if (res.ok) {
        const created = await res.json()
        setLinks((prev) => [...prev, created])
        setTitle('')
        setUrl('')
        setShowForm(false)
      }
    } finally {
      setSaving(false)
    }
  }

  async function toggleLink(id: string, active: boolean) {
    setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, active } : l)))
    await fetch('/api/links', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, active }),
    })
  }

  async function deleteLink(id: string) {
    setLinks((prev) => prev.filter((l) => l.id !== id))
    await fetch('/api/links', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
  }

  const username = (session?.user as any)?.username
  const activeLinks = links.filter((l) => l.active)
  const previewRadius =
    profile.buttonStyle === 'pill'
      ? '999px'
      : profile.buttonStyle === 'sharp'
        ? '4px'
        : '10px'

  return (
    <div className="p-8">
      <div className="flex gap-8">
        {/* Left: Link management */}
        <div className="flex-1 max-w-3xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Your Links</h1>
              {username && (
                <a
                  href={`/${username}`}
                  target="_blank"
                  className="text-sm text-indigo-600 hover:underline inline-flex items-center gap-1 mt-1"
                >
                  linkboard.io/{username}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Link
            </button>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <LinkIcon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {activeLinks.length}
                    <span className="text-sm font-normal text-slate-400">
                      /{links.length}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500">Active Links</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <MousePointerClick className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <a
                    href="/dashboard/analytics"
                    className="text-sm font-semibold text-purple-600 hover:underline"
                  >
                    View Analytics &rarr;
                  </a>
                  <p className="text-xs text-slate-500">Track your clicks</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add link form */}
          {showForm && (
            <form
              onSubmit={addLink}
              className="bg-white rounded-2xl border border-slate-100 p-6 mb-6 shadow-sm"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="My Portfolio"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900 transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    URL
                  </label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    placeholder="https://example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900 transition-shadow"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 disabled:opacity-50 flex items-center gap-2 transition-colors"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Add Link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setTitle('')
                    setUrl('')
                  }}
                  className="px-5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Links list */}
          {loading ? (
            <div className="text-center py-20 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
              Loading your links...
            </div>
          ) : links.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">
                No links yet
              </h3>
              <p className="text-slate-500 mb-6">
                Add your first link to get started
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-indigo-200 transition-all"
              >
                Add Your First Link
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {links.map((link) => (
                <div
                  key={link.id}
                  className={`group bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 ${
                    !link.active ? 'opacity-50' : ''
                  }`}
                >
                  <GripVertical className="w-5 h-5 text-slate-300 flex-shrink-0 cursor-grab" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">
                      {link.title}
                    </h3>
                    <p className="text-sm text-slate-500 truncate">{link.url}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => toggleLink(link.id, !link.active)}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                      title={link.active ? 'Hide link' : 'Show link'}
                    >
                      {link.active ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => deleteLink(link.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                      title="Delete link"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Phone preview */}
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
                  }}
                >
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold mb-2 shadow-lg">
                    {(profile.user?.name || session?.user?.name)?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <p
                    className="font-bold text-xs"
                    style={{ color: profile.textColor }}
                  >
                    {profile.user?.name || session?.user?.name || 'Your Name'}
                  </p>
                  {(profile.user?.bio || username) && (
                    <p
                      className="text-[10px] mt-0.5 opacity-50"
                      style={{ color: profile.textColor }}
                    >
                      {profile.user?.bio
                        ? profile.user.bio.length > 40
                          ? profile.user.bio.slice(0, 40) + '...'
                          : profile.user.bio
                        : `@${username}`}
                    </p>
                  )}

                  <div className="w-full space-y-2 mt-5">
                    {activeLinks.map((link) => (
                      <div
                        key={link.id}
                        className="w-full px-3 py-2.5 text-[10px] font-semibold text-center truncate"
                        style={{
                          backgroundColor: profile.buttonColor,
                          color: profile.buttonTextColor,
                          borderRadius: previewRadius,
                          boxShadow: `0 2px 8px -2px ${profile.buttonColor}40`,
                        }}
                      >
                        {link.title}
                      </div>
                    ))}
                    {activeLinks.length === 0 && (
                      <div className="text-center py-8">
                        <p
                          className="text-[10px] opacity-30"
                          style={{ color: profile.textColor }}
                        >
                          Your links will
                          <br />
                          appear here
                        </p>
                      </div>
                    )}
                  </div>

                  <p
                    className="mt-auto pt-6 text-[8px] opacity-20"
                    style={{ color: profile.textColor }}
                  >
                    linkboard.io/{username || 'you'}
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
