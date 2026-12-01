'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Loader2, Check, User, AlertTriangle } from 'lucide-react'

export default function SettingsPage() {
  const { data: session, update: updateSession } = useSession()
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [username, setUsername] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || '')
      setUsername((session.user as any).username || '')
    }
    fetch('/api/profile')
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        if (data.user) {
          setBio(data.user?.bio || '')
        }
      })
      .finally(() => setLoading(false))
  }, [session])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)
    setSaved(false)

    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, bio, username }),
    })

    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Failed to save')
    } else {
      setSaved(true)
      await updateSession()
      setTimeout(() => setSaved(false), 2000)
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px] text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account</p>
      </div>

      <form onSubmit={handleSave}>
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Profile</h2>
              <p className="text-xs text-slate-400">
                Your public profile information
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium mb-5">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-300 text-slate-900 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Username
              </label>
              <div className="flex items-center">
                <span className="px-3 py-3 rounded-l-xl border border-r-0 border-slate-200/80 bg-slate-50 text-sm text-slate-400 font-medium">
                  linkboard.io/
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) =>
                    setUsername(
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9_-]/g, ''),
                    )
                  }
                  className="w-full px-4 py-3 rounded-r-xl border border-slate-200/80 bg-slate-50/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-300 text-slate-900 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Bio
                </label>
                <span
                  className={`text-xs tabular-nums ${bio.length > 140 ? 'text-amber-500' : 'text-slate-400'}`}
                >
                  {bio.length}/160
                </span>
              </div>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                maxLength={160}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-300 resize-none text-slate-900 transition-all"
                placeholder="Tell the world about yourself..."
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                  saved
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-200'
                } disabled:opacity-50`}
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : saved ? (
                  <Check className="w-4 h-4" />
                ) : null}
                {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Danger Zone */}
      <div className="mt-8 bg-white rounded-2xl border border-red-100 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-red-600">Danger Zone</h2>
            <p className="text-xs text-slate-400">
              Irreversible and destructive actions
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </p>
        <button className="px-5 py-2.5 rounded-xl border-2 border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 hover:border-red-300 transition-all">
          Delete Account
        </button>
      </div>
    </div>
  )
}
