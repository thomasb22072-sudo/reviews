import React from 'react'

const services = [
  'Lawn Mowing & Maintenance',
  'Mulch Installation',
  'Spring & Fall Cleanups',
  'Hedge & Shrub Trimming',
  'Planting & Bed Maintenance',
  'Snow Removal',
  'Residential & Small Commercial Services',
]

export default function Services() {
  return (
    <section className="relative" id="services">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Our Services</h3>
          <p className="text-green-200/80 mt-2">We show up on time, work hard, and leave your property looking its best — every time.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item) => (
            <div key={item} className="group bg-slate-800/60 border border-green-500/20 rounded-xl p-5 hover:border-green-400/40 transition">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🌱</span>
                <div>
                  <p className="text-white font-medium">{item}</p>
                  <p className="text-xs text-green-200/60 mt-1">Quality, care, and attention to detail</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
