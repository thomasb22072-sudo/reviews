import React from 'react'

const packages = [
  {
    id: 'package-spring',
    title: 'Spring Cleanup Package',
    emoji: '🌸',
    price: 'Typical range: $100–$200+',
    features: [
      'Full property cleanup',
      'Leaf & debris removal',
      'Bed redefining',
      'Shrub trimming',
      'Mulch installation (material separate)',
    ],
    cta: 'Book Spring Cleanup',
  },
  {
    id: 'package-season',
    title: 'Full Season Lawn Maintenance',
    emoji: '☀',
    price: 'Weekly mow (per visit): $60–$100+ • Common $60–$90–$100+',
    features: [
      'Weekly mowing',
      'Edging & trimming',
      'Blowing off surfaces',
      'Basic weed control in beds',
      'Monthly or seasonal plans available',
    ],
    cta: 'Start Season Plan',
  },
  {
    id: 'package-snow',
    title: 'Snow Removal Contract',
    emoji: '❄',
    price: 'Per push or seasonal',
    features: [
      'Driveway clearing',
      'Walkway shoveling',
      'Salting & ice control',
      'Storm monitoring',
    ],
    cta: 'Reserve for Winter',
  },
]

export default function Packages() {
  const chips = [
    { href: '#package-spring', label: 'Spring' },
    { href: '#package-season', label: 'Full Season' },
    { href: '#package-snow', label: 'Winter/Snow' },
  ]

  return (
    <section className="relative" id="packages">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Packages</h3>
          <p className="text-green-200/80">Simple bundles that cover what you need</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {chips.map((c) => (
              <a key={c.href} href={c.href} className="px-3 py-1.5 text-sm rounded-full bg-white/10 ring-1 ring-white/20 text-white hover:bg-white/20">
                {c.label}
              </a>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((p) => (
            <div id={p.id} key={p.title} className="rounded-2xl bg-slate-800/60 border border-green-500/20 p-6">
              <div className="text-3xl">{p.emoji}</div>
              <h4 className="mt-2 text-xl font-semibold text-white">{p.title}</h4>
              <p className="text-green-100/90">{p.price}</p>
              <ul className="mt-4 space-y-2 text-green-100/90">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <div className="mt-5">
                <a href="#estimate" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-4 py-2 rounded-lg transition">
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
