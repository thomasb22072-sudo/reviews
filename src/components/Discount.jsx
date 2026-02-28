import React from 'react'

export default function Discount() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-600/30 to-green-700/20 border border-green-400/30 p-6 md:p-8 text-center">
          <div className="text-3xl">🇺🇸</div>
          <h4 className="mt-2 text-2xl md:text-3xl font-bold text-white">Community Discount</h4>
          <p className="mt-2 text-green-100">We proudly offer 10% OFF all services for:</p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="px-4 py-2 rounded-lg bg-white/10 ring-1 ring-white/20 text-white">Law Enforcement</div>
            <div className="px-4 py-2 rounded-lg bg-white/10 ring-1 ring-white/20 text-white">Military Veterans</div>
          </div>
          <p className="mt-4 text-green-200/80 text-sm">Thank you for your service and dedication to our community.</p>
        </div>
      </div>
    </section>
  )
}
