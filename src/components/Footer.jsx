import { ArrowUp } from 'lucide-react'
import { FaInstagram, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-white text-dark pt-20 pb-8 border-t border-primary/10 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] rounded-full radial-glow-1 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-left">
          
          {/* Logo & Slogan */}
          <div className="md:col-span-1">
            <span className="font-heading font-black text-2xl tracking-tight block mb-4 text-dark">
              Dr. Manasi's <span className="text-primary font-normal">Dental</span>
            </span>
            <p className="font-body text-xs text-dark/60 leading-relaxed">
              Award-winning digital orthodontic center and family dental clinic. Engineered for clinical perfection, designed for comfort.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" className="w-8 h-8 bg-primary/5 hover:bg-primary/20 rounded-full flex items-center justify-center border border-primary/10 text-primary transition-colors duration-300 hover-cursor-grow" aria-label="Instagram">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" className="w-8 h-8 bg-primary/5 hover:bg-primary/20 rounded-full flex items-center justify-center border border-primary/10 text-primary transition-colors duration-300 hover-cursor-grow" aria-label="Facebook">
                <FaFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="font-heading font-bold text-xs tracking-widest text-primary uppercase mb-6">
              SITEMAP
            </h4>
            <ul className="space-y-3 font-body text-xs text-dark/70">
              <li><a href="#hero" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#journey" className="hover:text-primary transition-colors">The Journey</a></li>
              <li><a href="#doctor" className="hover:text-primary transition-colors">About Dr. Manasi</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Clinical Services</a></li>
              <li><a href="#technology" className="hover:text-primary transition-colors">Technology</a></li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4 className="font-heading font-bold text-xs tracking-widest text-primary uppercase mb-6">
              VISIT US
            </h4>
            <p className="font-body text-xs text-dark/70 leading-relaxed mb-4">
              Royal Medical Plaza, Indiranagar, Bangalore, KA - 560038
            </p>
            <p className="font-body text-xs text-dark/70 mb-2">
              <span className="text-dark/45">Appointments: </span>+91 99999 99999
            </p>
            <p className="font-body text-xs text-dark/70">
              <span className="text-dark/45">Emergency: </span>+91 98888 88888
            </p>
          </div>

          {/* Newsletter / simulated subscribe */}
          <div>
            <h4 className="font-heading font-bold text-xs tracking-widest text-primary uppercase mb-6">
              NEWS & TIPS
            </h4>
            <p className="font-body text-xs text-dark/70 leading-relaxed mb-4">
              Subscribe to get dental hygiene tips and treatment updates from Dr. Manasi.
            </p>
            <div className="flex bg-secondary/40 border border-primary/10 rounded-full p-1 overflow-hidden focus-within:border-primary transition-colors">
              <input 
                type="email" 
                placeholder="your.email@gmail.com" 
                className="bg-transparent border-none text-xs text-dark focus:outline-none px-4 py-2 w-full font-body placeholder-dark/45"
              />
              <button className="bg-primary hover:bg-dark text-white px-4 py-2 rounded-full font-heading text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 hover-cursor-grow">
                SUB
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright details and scrolling anchor */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-primary/10 text-dark/45 text-[10px] tracking-wide font-body">
          <p>© {new Date().getFullYear()} Dr. Manasi's Dental Clinic. All Rights Reserved. Designed by Sabeel.</p>
          
          <button 
            onClick={scrollToTop} 
            className="flex items-center gap-1 hover:text-primary transition-colors duration-300 mt-4 md:mt-0 hover-cursor-grow"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  )
}
