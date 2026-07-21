import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Journey from './components/Journey'
import DoctorSection from './components/DoctorSection'
import Services from './components/Services'
import Features from './components/Features'
import Technology from './components/Technology'
import BeforeAfter from './components/BeforeAfter'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  // Initialize Lenis smooth scroll globally and sync with GSAP
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    })

    // Update ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update)

    // Synchronize GSAP ticker with Lenis raf
    const updateRaf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateRaf)
    gsap.ticker.lagSmoothing(0)

    // Clean up
    return () => {
      lenis.destroy()
      gsap.ticker.remove(updateRaf)
    }
  }, [])

  return (
    <div className="relative w-full min-h-screen bg-white text-dark overflow-x-hidden antialiased">
      {/* High-Performance Custom Cursor */}
      <CustomCursor />

      {/* Floating call / WhatsApp & sticky CTA handles */}
      <FloatingButtons />

      {/* Glassmorphic Top Navigation Header */}
      <Navbar />

      {/* Storytelling chapters */}
      <main className="w-full">
        {/* Chapter 1: The Beginning (Hero) */}
        <Hero />

        {/* Chapter 2: The Dental Health Journey */}
        <Journey />

        {/* Chapter 3: Meet Dr. Manasi */}
        <DoctorSection />

        {/* Chapter 4: Services interactive cards */}
        <Services />

        {/* Chapter 5: Features - Precision & Luxury Setting */}
        <Features />

        {/* Chapter 6: Advanced Technology grid */}
        <Technology />

        {/* Chapter 7: Smile transformations before-after comparison */}
        <BeforeAfter />

        {/* Chapter 8: Community Google Review testimonies */}
        <Testimonials />

        {/* Chapter 9: Immersive Clinic interiors gallery */}
        <Gallery />

        {/* Chapter 10: Visit Us location, FAQ & final CTA */}
        <Contact />
      </main>

      {/* Premium minimal footer */}
      <Footer />
    </div>
  )
}
