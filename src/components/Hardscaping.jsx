import React from 'react'

export default function Hardscaping() {
  const items = [
    'Paver Walkways',
    'Patios',
    'Retaining Walls',
    'Stone Borders',
    'Decorative Rock Installation',
    'Gravel Driveways',
    'Fire Pit Areas',
    'Small Outdoor Living Projects',
  ]
  return (
    <section className="relative" id="hardscaping">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Hardscaping Services</h3>
          <p className="text-green-200/80">Upgrade your property with custom installations.</p>
        </div>
        <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
          <ul className="grid sm:grid-cols-2 gap-3">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-green-100/90">
                <span className="mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
