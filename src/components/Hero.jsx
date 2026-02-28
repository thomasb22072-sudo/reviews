import React from 'react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_10%_0%,rgba(34,197,94,0.2),transparent),radial-gradient(800px_500px_at_90%_10%,rgba(52,211,153,0.15),transparent)]" />
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-10 relative">
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Welcome to CJ’s Landscaping
            </h2>
            <p className="mt-4 text-lg text-green-100/90 max-w-prose">
              We take pride in delivering high-quality, reliable landscaping and snow removal services. We don’t just maintain yards — we transform them.
            </p>
            <p className="mt-3 text-base text-green-200/90">
              Our mission is simple: <span className="font-semibold text-white">Go the extra yard to make your yard beautiful.</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="tel:19732244361" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-5 py-3 rounded-lg shadow-lg transition">
                📞 Call or Text
              </a>
              <a href="mailto:cjvigiletti48@gmail.com" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-lg ring-1 ring-white/20 transition">
                📧 Email Us
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-400/30 backdrop-blur-sm shadow-2xl p-6 flex items-end overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwcG90dGVyeSUyMGhhbmRtYWRlfGVufDB8MHx8fDE3NzIxMjkyODl8MA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30" />
              <div className="relative z-10">
                <p className="text-green-50 text-sm">Local • Reliable • Detail-Driven</p>
                <p className="text-white font-semibold text-lg">Residential & Small Commercial</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
