import Link from 'next/link'
import { Check, ArrowRight, Sparkles } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '1 link page',
      'Up to 5 links',
      'Basic analytics (7 days)',
      'Standard themes',
      'LinkBoard watermark',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    description: 'For creators who mean business',
    features: [
      'Unlimited link pages',
      'Unlimited links',
      'Advanced analytics (all time)',
      'Custom themes & colors',
      'Custom domain',
      'No watermark',
      'QR codes',
      'Priority support',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    name: 'Business',
    price: '$29',
    period: '/month',
    description: 'For teams and agencies',
    features: [
      'Everything in Pro',
      'Team collaboration (5 seats)',
      'API access',
      'Webhooks & integrations',
      'Custom CSS',
      'Dedicated support',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const faq = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes! You can upgrade or downgrade at any time. Changes take effect immediately and billing is prorated.',
  },
  {
    q: 'Is there a free trial for Pro?',
    a: 'Yes, Pro comes with a 14-day free trial. No credit card required to start.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, debit cards, and PayPal through our secure payment provider Stripe.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. No contracts, no cancellation fees. Cancel with one click from your dashboard.',
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-slate-900">
            <span className="text-gradient">Link</span>Board
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-sm font-semibold text-white hover:shadow-lg hover:shadow-indigo-200 transition-all"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="relative pt-32 pb-8 text-center px-6 overflow-hidden">
        <div className="absolute top-20 -left-32 w-[400px] h-[400px] bg-violet-100/50 rounded-full blur-[120px]" />
        <div className="absolute top-10 -right-32 w-[350px] h-[350px] bg-fuchsia-100/40 rounded-full blur-[120px]" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            14-day free trial on Pro
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Simple, transparent{' '}
            <span className="text-gradient">pricing</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Start free. Upgrade when you&apos;re ready. No hidden fees, no
            surprises.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 px-6">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 transition-all hover:translate-y-[-2px] ${
                p.popular
                  ? 'bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl shadow-slate-300 scale-[1.03] z-10'
                  : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-xs font-bold text-white shadow-lg shadow-indigo-200">
                  Most Popular
                </div>
              )}
              <h3
                className={`text-lg font-bold mb-1 ${p.popular ? 'text-white' : 'text-slate-900'}`}
              >
                {p.name}
              </h3>
              <p
                className={`text-sm mb-5 ${p.popular ? 'text-slate-400' : 'text-slate-500'}`}
              >
                {p.description}
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span
                  className={`text-5xl font-extrabold tracking-tight ${p.popular ? 'text-white' : 'text-slate-900'}`}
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
                  <li key={feat} className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        p.popular ? 'bg-indigo-500/20' : 'bg-indigo-50'
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${p.popular ? 'text-indigo-400' : 'text-indigo-600'}`}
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
                className={`block w-full py-3.5 rounded-xl text-center text-sm font-bold transition-all ${
                  p.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/30'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50/80 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-3 tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-slate-500 text-center mb-12">
            Everything you need to know
          </p>
          <div className="space-y-4">
            {faq.map((item) => (
              <div
                key={item.q}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
              >
                <h3 className="font-bold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500" />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white/10 rounded-full blur-[60px]" />
        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Create your free account in under a minute.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-indigo-600 font-bold hover:shadow-2xl hover:shadow-white/20 transition-all hover:scale-[1.02]"
          >
            Get Started Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
