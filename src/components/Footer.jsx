import React from 'react'

export default function Footer() {
  return (
    <footer className="relative">
      <div className="max-w-6xl mx-auto px-6 py-8 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-green-200/70">© {new Date().getFullYear()} CJ’s Landscaping. All rights reserved.</p>
          <div className="text-xs text-green-200/70">Serving residential & small commercial clients.</div>
        </div>
      </div>
    </footer>
  )
}
