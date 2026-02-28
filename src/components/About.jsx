import React from 'react'

export default function About() {
  return (
    <section className="relative" id="about">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-white">About Us</h3>
            <div className="space-y-4 text-green-100/90">
              <p>
                CJ’s Landscaping is a locally owned and operated company committed to providing dependable, high-quality landscaping and snow removal services. We take pride in delivering professional results with a strong focus on detail, reliability, and customer satisfaction.
              </p>
              <p>
                Our services include routine lawn maintenance, seasonal cleanups, mulching, trimming, property maintenance, and efficient snow removal throughout the winter months. We understand that your property is an investment, and we work diligently to maintain and enhance its appearance year-round.
              </p>
              <p>
                At CJ’s Landscaping, we believe consistency and communication are key. We show up on time, complete every job with care, and ensure our clients receive the dependable service they deserve. Our goal is to build long-term relationships by providing honest pricing, professional workmanship, and results that consistently exceed expectations.
              </p>
              <p>
                When you choose CJ’s Landscaping, you’re choosing a company that values quality, integrity, and pride in every project.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a href="#pricing" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-5 py-3 rounded-lg shadow transition">View Pricing</a>
              <a href="#packages" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-lg ring-1 ring-white/20 transition">See Packages</a>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-green-600/20 to-emerald-500/10 border border-green-400/30 p-6">
            <div className="text-white font-semibold mb-2">Service Snapshot</div>
            <ul className="space-y-2 text-green-100/90">
              <li>• Vernon, NJ — Sussex County</li>
              <li>• Residential & small commercial</li>
              <li>• Seasonal contracts available</li>
              <li>• Fast communication and reliable scheduling</li>
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/5 rounded-xl p-4 ring-1 ring-white/10">
                <div className="text-xl">📍</div>
                <p className="text-white font-medium mt-1">Vernon, NJ</p>
                <p className="text-green-200/80">Sussex County</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 ring-1 ring-white/10">
                <div className="text-xl">📞</div>
                <p className="text-white font-medium mt-1">973-224-4361</p>
                <p className="text-green-200/80">Call or Text</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
