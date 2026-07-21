import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Calendar, Clock, MapPin, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'
import toothImg from '../assets/tooth_3d.png'

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Orthodontics & Braces',
    date: '',
    notes: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const faqs = [
    {
      q: "What makes Dr. Manasi's orthodontic clinic different?",
      a: "Our clinic is fully digital. We use intraoral 3D scanners instead of mouth trays, meaning you get faster aligners delivery, perfect fits, and zero choking sensation. We specialize in pain-free laser dental cleanings."
    },
    {
      q: "How long does a clear aligners treatment take?",
      a: "Most aligners treatments are completed within 6 to 14 months, depending on the misalignment. We map out your entire transformation milestones digitally before we start, so you see your final smile beforehand."
    },
    {
      q: "Do you offer emergency dental services?",
      a: "Yes. We reserve slots daily for dental emergencies such as extreme nerve pain, broken braces brackets, or crown replacements. Call us directly to book an immediate priority slot."
    },
    {
      q: "Is there parking space available near the clinic?",
      a: "Yes, we have dedicated valet and free basement parking for our patients. Our building is wheelchair-accessible with lift systems."
    }
  ]

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTimeout(() => {
      setIsSubmitted(true)
    }, 800)
  }

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index)
  }

  return (
    <section 
      id="contact" 
      className="relative pt-24 pb-16 bg-white overflow-hidden border-t border-primary/5"
    >
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-[50vw] h-[50vw] rounded-full radial-glow-1 opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full radial-glow-2 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* ======================================================== */}
        {/* Animated FAQ Section */}
        {/* ======================================================== */}
        <div className="max-w-3xl mx-auto mb-28">
          <div className="text-center mb-16">
            <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
              PATIENT KNOWLEDGE BASE
            </span>
            <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
              Frequently Asked <span className="text-primary glow-text-primary">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="glass-panel border border-primary/10 rounded-[24px] overflow-hidden transition-all duration-300 hover:bg-secondary/20"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover-cursor-grow"
                >
                  <span className="font-heading font-bold text-base md:text-lg text-dark hover:text-primary transition-colors">
                    {faq.q}
                  </span>
                  {activeFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-dark/40 flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 pt-2 font-body text-sm md:text-base text-dark/70 leading-relaxed border-t border-primary/10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* Chapter 9: Visit Us & Booking Form */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-32">
          
          {/* Left Column: Timings & Location (lg:col-span-5) */}
          <div className="lg:col-span-5 text-left">
            <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
              CHAPTER 9: VISIT DR. MANASI'S CLINIC
            </span>
            <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight mb-8">
              Location & <br />
              <span className="text-primary glow-text-primary">Clinic Hours.</span>
            </h2>

            {/* Timing Panel */}
            <div className="glass-panel border border-primary/10 rounded-[32px] p-8 mb-8 space-y-6">
              <div className="flex gap-4 items-start">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-base text-dark mb-1">Clinic Timings</h4>
                  <p className="font-body text-sm text-dark/70">Monday — Saturday: 10:00 AM — 08:30 PM</p>
                  <p className="font-body text-sm text-dark/45 mt-1">Sunday: Closed (Except Emergencies)</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-base text-dark mb-1">Clinic Location</h4>
                  <p className="font-body text-sm text-dark/70 font-medium">
                    1st Floor, Royal Medical Plaza, Opp. Central Park, <br />
                    Indiranagar, Bangalore, Karnataka - 560038
                  </p>
                </div>
              </div>
            </div>

            {/* Vector Map Blueprint Layout in Light Blue (Awwwards Style) */}
            <div className="relative rounded-[32px] overflow-hidden aspect-[16/10] bg-secondary/40 border border-primary/10 shadow-lg group">
              <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center select-none">
                {/* Techy map visual grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(15,95,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,95,255,0.04)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                
                {/* Glowing radar ping at coordinate center */}
                <div className="relative w-16 h-16 flex items-center justify-center mb-4">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
                  <div className="absolute w-6 h-6 bg-primary rounded-full border-4 border-white shadow-xl shadow-primary/30 z-10" />
                </div>
                
                <h4 className="font-heading font-bold text-sm text-dark tracking-wider uppercase mb-1">
                  Dr. Manasi's Dental Center
                </h4>
                <p className="font-body text-xs text-dark/50 mb-6">
                  Bangalore Medical District
                </p>

                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-primary hover:bg-dark text-white px-6 py-2.5 rounded-full font-heading text-xs font-semibold tracking-wider uppercase transition-colors duration-300 pointer-events-auto hover-cursor-grow"
                >
                  Get GPS Directions
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Booking Form (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <div className="glass-panel border border-primary/10 rounded-[40px] p-8 md:p-12 shadow-xl shadow-primary/5 min-h-[500px] flex flex-col justify-center relative bg-white/60">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form-container"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-left w-full"
                  >
                    <h3 className="font-heading font-black text-2xl md:text-3xl text-dark tracking-tight mb-2">
                      Schedule a Consultation
                    </h3>
                    <p className="font-body text-sm text-dark/50 mb-8">
                      No databases linked. Submit to witness the completion success animation.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-heading font-bold text-dark/60 tracking-wider uppercase mb-2">
                            FULL NAME
                          </label>
                          <input 
                            type="text" 
                            name="name" 
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-6 py-4 bg-white border border-primary/10 focus:border-primary rounded-2xl font-body text-sm text-dark focus:outline-none transition-colors shadow-sm focus:shadow-md"
                            placeholder="Dr. John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-heading font-bold text-dark/60 tracking-wider uppercase mb-2">
                            PHONE NUMBER
                          </label>
                          <input 
                            type="tel" 
                            name="phone" 
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-6 py-4 bg-white border border-primary/10 focus:border-primary rounded-2xl font-body text-sm text-dark focus:outline-none transition-colors shadow-sm focus:shadow-md"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-heading font-bold text-dark/60 tracking-wider uppercase mb-2">
                            EMAIL ADDRESS
                          </label>
                          <input 
                            type="email" 
                            name="email" 
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-6 py-4 bg-white border border-primary/10 focus:border-primary rounded-2xl font-body text-sm text-dark focus:outline-none transition-colors shadow-sm focus:shadow-md"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-heading font-bold text-dark/60 tracking-wider uppercase mb-2">
                            SELECT SPECIALTY
                          </label>
                          <select 
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            className="w-full px-6 py-4 bg-white border border-primary/10 focus:border-primary rounded-2xl font-body text-sm text-dark focus:outline-none transition-colors shadow-sm focus:shadow-md"
                          >
                            <option>Orthodontics & Braces</option>
                            <option>Laser Teeth Whitening</option>
                            <option>Root Canal Therapy</option>
                            <option>Dental Implants</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-dark/60 tracking-wider uppercase mb-2">
                          PREFERRED DATE
                        </label>
                        <input 
                          type="date" 
                          name="date" 
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-6 py-4 bg-white border border-primary/10 focus:border-primary rounded-2xl font-body text-sm text-dark focus:outline-none transition-colors shadow-sm focus:shadow-md"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-dark text-white px-8 py-4.5 rounded-full font-heading font-bold tracking-wider uppercase transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-dark/10 hover-cursor-grow"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Confirm Appointment Request</span>
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="text-center py-12 flex flex-col items-center"
                  >
                    <div className="relative w-24 h-24 flex items-center justify-center mb-8">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 bg-accent/20 rounded-full" 
                      />
                      <CheckCircle className="w-20 h-20 text-accent relative z-10" />
                    </div>

                    <h3 className="font-heading font-black text-3xl text-dark tracking-tight mb-4">
                      Appointment Confirmed!
                    </h3>
                    
                    <p className="font-body text-sm md:text-base text-dark/70 max-w-md leading-relaxed mb-8">
                      Thank you, <span className="text-primary font-semibold">{formData.name}</span>. Your request for <span className="text-primary font-semibold">{formData.service}</span> on <span className="text-primary font-semibold">{formData.date}</span> has been simulated successfully. We will get back to you shortly.
                    </p>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-dark hover:bg-primary text-white px-8 py-3.5 rounded-full font-heading text-xs font-bold tracking-widest uppercase transition-colors duration-300 hover-cursor-grow"
                    >
                      Make Another Booking
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* FINAL CHAPTER: Climax Smiling Tooth Call-To-Action */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative rounded-[48px] bg-gradient-to-br from-secondary to-white text-dark p-12 md:p-24 overflow-hidden border border-primary/10 text-center mt-20 shadow-xl shadow-primary/5"
        >
          {/* Radial light backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,95,255,0.15)_0%,rgba(234,246,255,0)_70%)] pointer-events-none" />

          {/* Glowing particle stars inside final module */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full animate-ping"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDuration: `${3 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Tooth Logo (Using mix-blend-multiply on white background!) */}
            <motion.div 
              animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 mb-8 select-none pointer-events-none"
            >
              <img 
                src={toothImg} 
                alt="White Ceramic 3D Tooth" 
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_15px_30px_rgba(15,95,255,0.06)]" 
              />
            </motion.div>

            <span className="text-primary font-heading font-extrabold tracking-widest text-xs uppercase mb-4">
              THE FINAL CHAPTER
            </span>

            <h3 className="font-heading font-black text-4xl md:text-6xl tracking-tight leading-none mb-8 max-w-3xl">
              Your Beautiful Smile <br />
              <span className="text-primary glow-text-primary">Starts Here.</span>
            </h3>

            <button
              onClick={() => {
                const form = document.querySelector('form')
                if (form) {
                  form.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-primary hover:bg-dark text-white px-10 py-5 rounded-full font-heading font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20 hover-cursor-grow"
            >
              Book Your Appointment
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
