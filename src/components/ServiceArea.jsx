import React from 'react'

export default function ServiceArea() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="rounded-2xl bg-slate-800/60 border border-green-500/30 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌿</span>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">CJ’s Landscaping</h3>
              <p className="text-green-200/90">Going the Extra Yard to Make Your Yard Beautiful.</p>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-4 ring-1 ring-white/10">
              <div className="text-xl">📍</div>
              <p className="mt-2 text-white font-medium">Serving Vernon, New Jersey</p>
              <p className="text-green-200/80 text-sm">Sussex County</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 ring-1 ring-white/10">
              <div className="text-xl">📞</div>
              <p className="mt-2 text-white font-medium">973-224-4361</p>
              <p className="text-green-200/80 text-sm">Call or Text Anytime</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 ring-1 ring-white/10">
              <div className="text-xl">📧</div>
              <p className="mt-2 text-white font-medium">cjvigiletti48@gmail.com</p>
              <p className="text-green-200/80 text-sm">Fast, friendly replies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
