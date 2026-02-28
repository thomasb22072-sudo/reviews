import React, { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#about', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#seasonal', label: 'Seasonal' },
    { href: '#packages', label: 'Packages' },
    { href: '#gallery', label: 'Photos' },
    { href: '#hardscaping', label: 'Hardscaping' },
    { href: '#pricing', label: 'Prices' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#estimate', label: 'Get Estimate' },
  ]

  return (
    <header className="relative z-10">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen((o) => !o)}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 ring-1 ring-white/15 text-white"
            aria-label="Toggle menu"
          >
            ☰
          </button>
          {/* Logo */}
          <img
            src="https://flamesimagestorage.blob.core.windows.net/files/705d8e3c-b0dc-4800-999e-720ac4870c24_1772139711676_prj_j7ly368c/c979f534-d01f-4a28-ae14-e87ec6c17086-IMG_4853.jpeg"
            alt="CJ’s Landscaping Logo"
            className="w-12 h-12 rounded-lg object-cover ring-1 ring-green-500/30 bg-white/5"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">CJ’s Landscaping</h1>
            <p className="text-xs sm:text-sm text-green-200/80">Going the Extra Yard to Make Your Yard Beautiful.</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          {links.slice(0, 7).map((l) => (
            <a key={l.href} href={l.href} className="text-green-200 hover:text-white transition text-sm">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <a href="tel:19732244361" className="text-green-200 hover:text-white transition">📞 973-224-4361</a>
          <a href="mailto:cjvigiletti48@gmail.com" className="text-green-200 hover:text-white transition">📧 cjvigiletti48@gmail.com</a>
          <a href="#estimate" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-4 py-2 rounded-lg shadow transition">
            Get Free Estimate
          </a>
        </div>
      </div>

      {/* Dropdown menu for mobile */}
      {open && (
        <nav className="sm:hidden">
          <div className="max-w-6xl mx-auto px-6 pb-4">
            <div className="rounded-2xl bg-slate-800/80 border border-white/10 p-4 grid grid-cols-2 gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg bg-white/5 ring-1 ring-white/10 px-3 py-2 text-sm text-white hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
