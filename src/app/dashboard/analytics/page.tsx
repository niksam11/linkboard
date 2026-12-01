'use client'

import { useState, useEffect } from 'react'
import {
  BarChart3,
  MousePointerClick,
  TrendingUp,
  Users,
  Loader2,
  Zap,
} from 'lucide-react'

interface Stats {
  totalClicks: number
  clicksToday: number
  clicksThisWeek: number
  topLinks: { title: string; clicks: number }[]
  recentClicks: {
    linkTitle: string
    timestamp: string
    device: string
    country: string
  }[]
}

const emptyStats: Stats = {
  totalClicks: 0,
  clicksToday: 0,
  clicksThisWeek: 0,
  topLinks: [],
  recentClicks: [],
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats>(emptyStats)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => (r.ok ? r.json() : emptyStats))
      .then(setStats)
      .finally(() => setLoading(false))
  }, [])

  const statCards = [
    {
      label: 'Total Clicks',
      value: stats.totalClicks,
      icon: MousePointerClick,
      gradient: 'from-indigo-500 to-purple-500',
      bg: 'bg-indigo-50',
    },
    {
      label: 'Today',
      value: stats.clicksToday,
      icon: Zap,
      gradient: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
    },
    {
      label: 'This Week',
      value: stats.clicksThisWeek,
      icon: TrendingUp,
      gradient: 'from-violet-500 to-pink-500',
      bg: 'bg-violet-50',
    },
    {
      label: 'Unique Links',
      value: stats.topLinks.length,
      icon: BarChart3,
      gradient: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50',
    },
  ]

  const maxClicks = Math.max(...stats.topLinks.map((l) => l.clicks), 1)
  const barColors = [
    'from-indigo-500 to-purple-500',
    'from-violet-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-500',
    'from-amber-500 to-orange-500',
  ]

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px] text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-500 mt-1">
          See how your links are performing
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br ${s.gradient} text-white shadow-lg shadow-${s.bg}`}
            >
              <s.icon className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {s.value}
            </p>
            <p className="text-sm text-slate-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Top Links */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 mb-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-900">
            Top Performing Links
          </h2>
          {stats.topLinks.length > 0 && (
            <span className="text-xs font-medium text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
              {stats.topLinks.reduce((a, l) => a + l.clicks, 0)} total clicks
            </span>
          )}
        </div>
        {stats.topLinks.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="w-7 h-7 text-indigo-400" />
            </div>
            <p className="text-slate-500 text-sm font-medium">
              No click data yet
            </p>
            <p className="text-slate-400 text-xs mt-1">
              Share your page to start tracking!
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {stats.topLinks.map((link, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-300 w-5 text-right">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {link.title}
                    </p>
                    <span className="text-xs font-bold text-slate-600 tabular-nums ml-3">
                      {link.clicks}
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${barColors[i % barColors.length]} rounded-full transition-all duration-700`}
                      style={{ width: `${(link.clicks / maxClicks) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Clicks */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-6">
          Recent Activity
        </h2>
        {stats.recentClicks.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center mx-auto mb-3">
              <MousePointerClick className="w-7 h-7 text-purple-400" />
            </div>
            <p className="text-slate-500 text-sm font-medium">
              No recent clicks yet
            </p>
            <p className="text-slate-400 text-xs mt-1">
              Clicks will appear here in real-time
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6">
            <table className="w-full text-sm min-w-[500px]">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left pb-3 px-6 font-semibold text-slate-400 text-xs uppercase tracking-wider">
                    Link
                  </th>
                  <th className="text-left pb-3 px-3 font-semibold text-slate-400 text-xs uppercase tracking-wider">
                    Device
                  </th>
                  <th className="text-left pb-3 px-3 font-semibold text-slate-400 text-xs uppercase tracking-wider">
                    Location
                  </th>
                  <th className="text-right pb-3 px-6 font-semibold text-slate-400 text-xs uppercase tracking-wider">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.recentClicks.map((click, i) => (
                  <tr
                    key={i}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-medium text-slate-900">
                      {click.linkTitle}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">
                      {click.device || '—'}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">
                      {click.country || '—'}
                    </td>
                    <td className="py-3.5 px-6 text-slate-400 text-right tabular-nums">
                      {new Date(click.timestamp).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
