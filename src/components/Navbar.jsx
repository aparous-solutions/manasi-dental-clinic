import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Calendar } from 'lucide-react'
import toothLogo from '../assets/tooth_3d.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'The Journey', id: 'journey' },
    { name: 'About Dr. Manasi', id: 'doctor' },
    { name: 'Services', id: 'services' },
    { name: 'Technology', id: 'technology' },
    { name: 'Transformations', id: 'before-after' },
    { name: 'Studio', id: 'gallery' },
  ]

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-4 bg-white/60 backdrop-blur-md border-b border-primary/5 shadow-sm'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-2 cursor-pointer group hover-cursor-grow"
        >
          <img 
            src={toothLogo} 
            alt="Tooth Logo" 
            className="w-8 h-8 object-contain mix-blend-multiply scale-110 rotate-[-12deg] group-hover:rotate-[12deg] transition-transform duration-500" 
          />
          <span className="font-heading font-bold text-xl tracking-tight text-dark">
            Dr. Manasi's <span className="text-primary font-normal">Dental</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-body text-sm font-medium text-dark/70 hover:text-primary transition-colors duration-300 relative py-1 hover-cursor-grow group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 bg-primary hover:bg-dark text-white px-6 py-2.5 rounded-full font-heading font-semibold text-sm transition-all duration-300 hover:scale-105 shadow-md shadow-primary/10 hover-cursor-grow"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Consultation</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-dark hover:text-primary transition-colors hover-cursor-grow"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-b border-primary/5 px-6 py-6 flex flex-col gap-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-body text-base font-semibold text-dark/80 hover:text-primary text-left py-2 border-b border-light-gray transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-dark text-white px-6 py-3 rounded-full font-heading font-semibold text-sm mt-2 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
