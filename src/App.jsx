import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ServiceArea from './components/ServiceArea'
import About from './components/About'
import Services from './components/Services'
import SeasonalServices from './components/SeasonalServices'
import Packages from './components/Packages'
import Gallery from './components/Gallery'
import Hardscaping from './components/Hardscaping'
import Pricing from './components/Pricing'
import Discount from './components/Discount'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white">
      {/* Subtle pattern overlay */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,197,94,0.08),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(52,211,153,0.06),transparent_40%)]" />

      <div className="relative">
        <Header />
        <Hero />
        <Categories />
        <ServiceArea />
        <About />
        <Services />
        <SeasonalServices />
        <Packages />
        <Gallery />
        <Hardscaping />
        <Pricing />
        <Discount />
        <Reviews />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}

export default App
