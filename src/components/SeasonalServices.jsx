import React from 'react'

const sections = [
  {
    icon: '🌸',
    title: 'SPRING SERVICES',
    subtitle: 'Get your property ready for the season.',
    items: [
      'Full Spring Cleanups',
      'Leaf & Debris Removal',
      'Mulch Installation',
      'Flower Bed Edging & Redefining',
      'Shrub & Hedge Trimming',
      'Small Tree Trimming',
      'Storm Cleanup',
      'Property Cleanouts',
    ],
  },
  {
    icon: '☀',
    title: 'SUMMER SERVICES',
    subtitle: 'Keep your lawn healthy and sharp all season.',
    items: [
      'Weekly & Bi-Weekly Lawn Maintenance',
      'Edging & Line Trimming',
      'Fertilizer Programs',
      'Weed Control',
      'Hedge & Bush Shaping',
      'Garden Bed Maintenance',
      'Planting (Flowers, Shrubs, Small Trees)',
      'Property Maintenance Plans',
      'Brush & Overgrowth Removal',
    ],
  },
  {
    icon: '🍂',
    title: 'FALL SERVICES',
    subtitle: 'Prepare your property for winter the right way.',
    items: [
      'Leaf Removal (One-Time or Seasonal Plans)',
      'Fall Cleanups',
      'Final Lawn Cut',
      'Mulch Refresh',
      'Shrub & Hedge Trimming',
      'Yard Waste Removal',
      'Storm Prep Cleanup',
      'Property Winter Prep',
    ],
  },
  {
    icon: '❄',
    title: 'WINTER / SNOW SERVICES',
    subtitle: 'Reliable winter protection in Vernon & Sussex County.',
    items: [
      'Driveway Snow Removal',
      'Walkway Shoveling',
      'Ice Control & Salting',
      'Storm Monitoring',
      'On-Call Snow Service',
      'Seasonal Snow Contracts',
      'Commercial Snow Removal',
    ],
  },
]

export default function SeasonalServices() {
  return (
    <section className="relative" id="seasonal">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Seasonal Services</h3>
          <p className="text-green-200/80">Year-round care tailored to your property</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((sec) => (
            <div key={sec.title} className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <div className="text-2xl shrink-0">{sec.icon}</div>
                <div>
                  <h4 className="text-xl font-semibold text-white">{sec.title}</h4>
                  <p className="text-green-200/80 text-sm mt-1">{sec.subtitle}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-green-100/90">
                    <span className="mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
