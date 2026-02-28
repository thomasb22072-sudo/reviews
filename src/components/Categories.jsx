import React from 'react'

const categories = [
  {
    id: 'pricing',
    title: 'Prices',
    emoji: '💲',
    blurb: 'Transparent, seasonal-friendly pricing.'
  },
  {
    id: 'packages',
    title: 'Packages',
    emoji: '📦',
    blurb: 'Season-ready bundles for any property.'
  },
  {
    id: 'about',
    title: 'About Us',
    emoji: '👋',
    blurb: 'Local, reliable, and detail-driven.'
  },
  {
    id: 'gallery',
    title: 'Photos',
    emoji: '🖼️',
    blurb: 'See our work and transformations.'
  },
  {
    id: 'reviews',
    title: 'Reviews',
    emoji: '⭐',
    blurb: 'What your neighbors are saying.'
  }
]

export default function Categories() {
  return (
    <section className="relative" id="categories">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Browse by Category</h3>
          <p className="text-green-200/80">Jump to the section you’re looking for</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="group rounded-2xl p-5 bg-slate-800/60 border border-green-500/20 hover:border-green-400/40 transition block">
              <div className="text-3xl mb-2">{c.emoji}</div>
              <div className="text-white font-semibold">{c.title}</div>
              <div className="text-green-200/75 text-sm mt-1">{c.blurb}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
