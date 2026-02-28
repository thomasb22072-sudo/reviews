import React from 'react'

export default function CTA() {
  return (
    <section className="relative" id="estimate">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="rounded-2xl bg-slate-900/60 border border-green-400/30 p-8 text-center">
          <h4 className="text-2xl md:text-3xl font-bold text-white">Get Your Free Estimate Today</h4>
          <p className="mt-3 text-green-200/90">Ready to upgrade your yard?</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:19732244361" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-5 py-3 rounded-lg shadow transition">
              📞 Call or Text 973-224-4361
            </a>
            <a href="mailto:cjvigiletti48@gmail.com" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-lg ring-1 ring-white/20 transition">
              📧 Email cjvigiletti48@gmail.com
            </a>
          </div>
          <p className="mt-4 text-green-200/70 text-sm">Let CJ’s Landscaping go the extra yard for you.</p>
        </div>
      </div>
    </section>
  )
}
