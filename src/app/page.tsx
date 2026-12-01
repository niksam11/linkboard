'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import {
  Palette,
  BarChart3,
  QrCode,
  Zap,
  Link2,
  Globe,
  ArrowRight,
  Check,
  Star,
  Sparkles,
  MousePointerClick,
  Shield,
  ChevronDown,
} from 'lucide-react'

/* ─── Scroll reveal hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed')
        }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    el.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return ref
}

/* ─── 3D tilt card ─── */
function TiltCard({
  children,
  className = '',
  intensity = 12,
}: {
  children: React.ReactNode
  className?: string
  intensity?: number
}) {
  const card = useRef<HTMLDivElement>(null)

  const handleMove = useCallback(
    (e: React.MouseEvent) => {
      const el = card.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width - 0.5) * intensity
      const y = ((e.clientY - r.top) / r.height - 0.5) * -intensity
      el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.02,1.02,1.02)`
    },
    [intensity],
  )

  const handleLeave = useCallback(() => {
    if (card.current)
      card.current.style.transform =
        'perspective(800px) rotateY(0) rotateX(0) scale3d(1,1,1)'
  }, [])

  return (
    <div
      ref={card}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-300 ease-out ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  )
}

/* ─── Animated counter ─── */
function Counter({ target, suffix = '' }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const ran = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !ran.current) {
          ran.current = true
          const dur = 2200
          const t0 = performance.now()
          const step = (now: number) => {
            const p = Math.min((now - t0) / dur, 1)
            const ease = 1 - Math.pow(1 - p, 4)
            setVal(Math.floor(ease * target))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}

/* ─── Data ─── */
const features = [
  {
    icon: Palette,
    title: 'Beautiful Themes',
    desc: 'Dozens of stunning presets or fully custom. Every pixel, your way.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    desc: 'Real-time clicks, locations, devices, and referrers. Know your audience.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: QrCode,
    title: 'QR Codes',
    desc: 'Beautiful, branded QR codes for print, packaging, and events.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-emerald-500 to-teal-400',
  },
  {
    icon: Zap,
    title: 'Blazing Fast',
    desc: 'Sub-100ms loads worldwide. Your audience never waits.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Link2,
    title: 'Smart Links',
    desc: 'Schedule, reorder, toggle — full control with zero friction.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Globe,
    title: 'Custom Domain',
    desc: 'Your domain. Your brand. Zero trace of us unless you want it.',
    span: 'col-span-1 row-span-1',
    gradient: 'from-indigo-500 to-blue-500',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'Free forever',
    desc: 'Everything to get started',
    features: ['1 link page', '5 links', '7-day analytics', 'Standard themes'],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    desc: 'For serious creators',
    features: [
      'Unlimited pages & links',
      'All-time analytics',
      'Custom themes & colors',
      'Custom domain',
      'QR codes',
      'No watermark',
      'Priority support',
    ],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Business',
    price: '$29',
    period: '/month',
    desc: 'For teams & agencies',
    features: [
      'Everything in Pro',
      'Team seats (5)',
      'API access',
      'Webhooks',
      'Custom CSS',
      'SLA guarantee',
      'Dedicated support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Creator · 240K followers',
    text: 'Switched from Linktree and my newsletter signups doubled in two weeks. The analytics alone are worth it.',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    name: 'Marcus Reeves',
    role: 'Freelance Designer',
    text: 'Finally a bio-link tool that matches my brand. The customization is insane — my page looks like I spent weeks on it.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    name: 'Priya Patel',
    role: 'Small Business Owner',
    text: 'Set up in five minutes, QR code on our business cards, and we can track everything. Clients love the professional look.',
    color: 'from-emerald-500 to-teal-400',
  },
]

/* ─── Page ─── */
export default function HomePage() {
  const container = useReveal()

  return (
    <div ref={container} className="overflow-x-hidden">
      {/* ───── Navbar ───── */}
      <nav className="fixed top-0 w-full z-50 glass-strong shadow-sm shadow-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            <span className="text-gradient">Link</span>
            <span className="text-slate-800">Board</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              Pricing
            </a>
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              Log in
            </Link>
            <Link
              href="/signup"
              className="shimmer px-5 py-2.5 rounded-2xl bg-gradient-primary text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
            >
              Get Started Free
            </Link>
          </div>
          <Link
            href="/signup"
            className="md:hidden px-4 py-2 rounded-xl bg-gradient-primary text-white text-sm font-semibold"
          >
            Start Free
          </Link>
        </div>
      </nav>

      {/* ───── Hero ───── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Gradient mesh blobs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-violet-200/50 rounded-full blur-[120px] animate-blob" />
          <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px] animate-blob-reverse" />
          <div className="absolute -bottom-20 left-1/3 w-[700px] h-[500px] bg-fuchsia-100/50 rounded-full blur-[120px] animate-pulse-soft" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dots opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <div>
            <div data-reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-200/50 mb-8">
              <Sparkles className="w-4 h-4 text-violet-500" />
              <span className="text-sm font-medium text-violet-700">
                Powering 50,000+ creators
              </span>
            </div>

            <h1 data-reveal data-reveal-delay="1" className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
              One Link to{' '}
              <span className="text-gradient">Rule Them All.</span>
            </h1>

            <p data-reveal data-reveal-delay="2" className="text-lg sm:text-xl text-slate-500 leading-relaxed mb-10 max-w-lg">
              Create stunning link-in-bio pages with 3D themes, real-time
              analytics, and zero code. Stand out from every other creator.
            </p>

            <div data-reveal data-reveal-delay="3" className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/signup"
                className="group shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-primary text-white font-semibold text-lg shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-[1.02]"
              >
                Start for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass border border-slate-200 text-slate-700 font-semibold hover:bg-white/80 transition-all"
              >
                See Features
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            <div data-reveal data-reveal-delay="4" className="flex items-center gap-8 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-500" /> No credit card
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" /> Setup in 60 seconds
              </span>
            </div>
          </div>

          {/* Right — 3D phone mockup */}
          <div data-reveal data-reveal-delay="2" className="hidden lg:flex justify-center">
            <div
              className="relative animate-float"
              style={{
                perspective: '1200px',
              }}
            >
              <div
                className="relative"
                style={{
                  transform: 'rotateY(-12deg) rotateX(5deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Phone body */}
                <div className="w-[300px] h-[600px] bg-white rounded-[48px] p-3 shadow-2xl shadow-slate-300/60 border border-slate-100">
                  <div className="w-full h-full rounded-[38px] overflow-hidden bg-gradient-to-b from-violet-50 via-white to-fuchsia-50 p-6 flex flex-col items-center">
                    {/* Notch */}
                    <div className="w-28 h-6 bg-black rounded-full mb-4 opacity-80" />

                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-3xl font-bold mb-3 shadow-lg shadow-violet-300/50">
                      A
                    </div>
                    <p className="font-bold text-slate-900">Alex Chen</p>
                    <p className="text-xs text-slate-400 mb-5">
                      Creator &amp; Designer
                    </p>
                    {[
                      { label: 'Portfolio', color: 'bg-violet-600' },
                      { label: 'YouTube', color: 'bg-red-500' },
                      { label: 'Twitter', color: 'bg-sky-500' },
                      { label: 'Newsletter', color: 'bg-emerald-500' },
                    ].map((btn) => (
                      <div
                        key={btn.label}
                        className={`w-full px-5 py-3 mb-2.5 rounded-2xl ${btn.color} text-white text-sm font-semibold text-center shadow-md`}
                      >
                        {btn.label}
                      </div>
                    ))}
                    <p className="mt-auto text-[10px] text-slate-300">
                      linkboard.io/alexchen
                    </p>
                  </div>
                </div>

                {/* Floating elements around phone */}
                <div
                  className="absolute -top-6 -right-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400 to-fuchsia-400 shadow-lg shadow-violet-300/40 animate-float-reverse flex items-center justify-center text-white"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <BarChart3 className="w-7 h-7" />
                </div>
                <div
                  className="absolute top-1/3 -left-12 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 shadow-lg shadow-blue-300/40 animate-float flex items-center justify-center text-white"
                  style={{ transform: 'translateZ(30px)', animationDelay: '-2s' }}
                >
                  <Link2 className="w-6 h-6" />
                </div>
                <div
                  className="absolute -bottom-4 -right-6 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 shadow-lg shadow-emerald-300/40 animate-float-slow flex items-center justify-center text-white"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <QrCode className="w-5 h-5" />
                </div>
              </div>

              {/* Glow behind phone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[400px] bg-gradient-to-br from-violet-300/30 to-fuchsia-300/30 rounded-full blur-[80px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ───── Stats bar ───── */}
      <section className="py-16 border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: 50000, s: '+', label: 'Active Creators' },
            { n: 10, s: 'M+', label: 'Clicks Tracked' },
            { n: 99, s: '%', label: 'Uptime SLA' },
            { n: 4.9, s: '★', label: 'Avg Rating' },
          ].map((stat) => (
            <div key={stat.label} data-reveal>
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-1">
                <Counter
                  target={stat.n}
                  suffix={stat.s}
                />
              </p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Features ───── */}
      <section id="features" className="py-28 relative">
        <div className="absolute inset-0 -z-10 bg-dots opacity-20" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-reveal>
            <p className="text-sm font-bold text-violet-600 uppercase tracking-widest mb-3">
              Features
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Everything you need to{' '}
              <span className="text-gradient">stand out</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Powerful tools, beautiful defaults. Build your presence in
              minutes, not days.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <TiltCard key={f.title}>
                <div
                  data-reveal
                  data-reveal-delay={String((i % 3) + 1)}
                  className="gradient-border h-full rounded-3xl bg-white p-7 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-shadow duration-500"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-lg`}
                    style={{ boxShadow: `0 8px 24px -4px rgba(139, 92, 246, 0.3)` }}
                  >
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section className="py-28 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-violet-100/40 rounded-full blur-[100px]" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16" data-reveal>
            <p className="text-sm font-bold text-violet-600 uppercase tracking-widest mb-3">
              How it works
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Live in <span className="text-gradient">3 minutes</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Sign up instantly',
                desc: 'Create your account with one click. No credit card, no catch.',
                icon: Sparkles,
              },
              {
                step: '02',
                title: 'Add your links',
                desc: 'Paste your URLs, choose a stunning theme, and customize every detail.',
                icon: Link2,
              },
              {
                step: '03',
                title: 'Share everywhere',
                desc: 'Your unique URL works on Instagram, TikTok, Twitter, YouTube — everywhere.',
                icon: MousePointerClick,
              },
            ].map((s, i) => (
              <TiltCard key={s.step} intensity={8}>
                <div
                  data-reveal
                  data-reveal-delay={String(i + 1)}
                  className="relative text-center bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-violet-100/50 transition-all duration-500"
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-gradient-primary text-white text-sm font-bold flex items-center justify-center shadow-lg shadow-violet-500/25">
                    {s.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center mx-auto mt-4 mb-5">
                    <s.icon className="w-7 h-7 text-violet-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-slate-500">{s.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Pricing ───── */}
      <section id="pricing" className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-reveal>
            <p className="text-sm font-bold text-violet-600 uppercase tracking-widest mb-3">
              Pricing
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Simple, <span className="text-gradient">transparent</span>{' '}
              pricing
            </h2>
            <p className="text-lg text-slate-400">
              No hidden fees. Upgrade or cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p, i) => (
              <TiltCard key={p.name} intensity={6}>
                <div
                  data-reveal
                  data-reveal-delay={String(i + 1)}
                  className={`relative rounded-3xl p-8 h-full ${
                    p.popular
                      ? 'bg-slate-900 text-white shadow-2xl shadow-slate-400/20 scale-[1.03] z-10'
                      : 'bg-white border border-slate-200 shadow-sm'
                  }`}
                >
                  {p.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-primary text-white text-xs font-bold shadow-lg shadow-violet-500/30">
                      Most Popular
                    </div>
                  )}
                  <h3
                    className={`text-lg font-bold mb-1 ${p.popular ? 'text-white' : 'text-slate-900'}`}
                  >
                    {p.name}
                  </h3>
                  <p
                    className={`text-sm mb-6 ${p.popular ? 'text-slate-400' : 'text-slate-500'}`}
                  >
                    {p.desc}
                  </p>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span
                      className={`text-5xl font-extrabold ${p.popular ? 'text-white' : 'text-slate-900'}`}
                    >
                      {p.price}
                    </span>
                    <span
                      className={`text-sm ${p.popular ? 'text-slate-400' : 'text-slate-500'}`}
                    >
                      {p.period}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                            p.popular
                              ? 'bg-violet-500/30'
                              : 'bg-violet-100'
                          }`}
                        >
                          <Check
                            className={`w-3 h-3 ${p.popular ? 'text-violet-300' : 'text-violet-600'}`}
                          />
                        </div>
                        <span
                          className={`text-sm ${p.popular ? 'text-slate-300' : 'text-slate-600'}`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/signup"
                    className={`block w-full py-3.5 rounded-2xl text-center text-sm font-bold transition-all ${
                      p.popular
                        ? 'bg-gradient-primary text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Testimonials ───── */}
      <section className="py-28 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16" data-reveal>
            <p className="text-sm font-bold text-violet-600 uppercase tracking-widest mb-3">
              Testimonials
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Loved by <span className="text-gradient">creators</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TiltCard key={t.name} intensity={6}>
                <div
                  data-reveal
                  data-reveal-delay={String(i + 1)}
                  className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-violet-100/50 transition-all duration-500 h-full"
                >
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-5 h-5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div
                      className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold shadow-md`}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600" />

        {/* Floating shapes */}
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 animate-float-slow" />
        <div className="absolute bottom-10 right-20 w-24 h-24 rounded-2xl bg-white/10 animate-float-reverse rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-white/5 animate-float" />
        <div className="absolute bottom-1/3 right-1/3 w-20 h-20 rounded-3xl bg-white/5 animate-spin-slow" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2
            data-reveal
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6"
          >
            Ready to level up?
          </h2>
          <p data-reveal data-reveal-delay="1" className="text-lg text-violet-100 mb-10">
            Join 50,000+ creators who chose to stand out. Your audience is
            waiting.
          </p>
          <Link
            href="/signup"
            data-reveal
            data-reveal-delay="2"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-white text-violet-700 font-bold text-lg shadow-2xl shadow-violet-900/30 hover:shadow-violet-900/50 transition-all hover:scale-[1.03]"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-14">
            <div>
              <p className="text-xl font-extrabold text-white mb-3">
                <span className="text-gradient">Link</span>Board
              </p>
              <p className="text-sm leading-relaxed">
                The modern link-in-bio platform for creators, freelancers, and
                businesses.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Product
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Company
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Legal
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} LinkBoard. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
