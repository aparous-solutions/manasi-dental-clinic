import { motion } from 'framer-motion'
import doctorImg from '../assets/doctor.png'

export default function DoctorSection() {
  return (
    <section 
      id="doctor" 
      className="relative py-24 md:py-32 bg-light-gray overflow-hidden border-t border-primary/5 text-dark"
    >
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full radial-glow-2 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-16 relative z-10">
        
        {/* Left Column: Doctor Photo Card (lg:col-span-5) */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm md:max-w-md"
          >
            {/* The Photo Container with gold/beige border frame */}
            <div className="relative rounded-[40px] overflow-hidden border border-amber-200/60 bg-[#FDFBF7] shadow-xl p-5 backdrop-blur-sm group">
              <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] bg-dark">
                <img 
                  src={doctorImg} 
                  alt="Dr. Manasi" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
              </div>

              {/* Floating Card inside Frame */}
              <div className="absolute bottom-8 left-8 right-8 glass-panel border border-white/60 rounded-3xl p-5 text-left shadow-lg">
                <span className="text-dark font-heading font-black text-xl block leading-tight">
                  Dr. Manasi
                </span>
                <span className="text-primary font-body text-xs font-bold uppercase tracking-wider block mt-1">
                  Founder & Chief Surgeon
                </span>
              </div>
            </div>

            {/* Float experience pill */}
            <div className="absolute -right-6 top-1/4 glass-panel border border-white/50 rounded-2xl px-5 py-3 shadow-lg hidden sm:block text-left">
              <span className="text-[10px] text-dark/50 font-body font-bold block uppercase tracking-wider">Experience</span>
              <span className="font-heading font-black text-lg text-primary">15+ Years</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Narrative Wording (lg:col-span-7) */}
        <div className="lg:col-span-7 text-left">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block"
          >
            ABOUT DENTAL CLINIC
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight text-dark leading-tight mb-8"
          >
            Crafting Smiles, <br />
            <span className="text-primary glow-text-primary">Changing Lives.</span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6 text-dark/75 font-body text-base md:text-lg leading-relaxed mb-12"
          >
            <p>
              Dr. Manasi's Dental Clinic & Orthodontic Center integrates high-precision clinical technology with a luxurious patient-first experience. Our mission is to alleviate the stress of standard dental clinics and deliver elite treatments.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic text-dark/80 font-medium my-4">
              "The mission is to provide surgical precision served in a comforting environment that makes you feel completely at ease."
            </blockquote>
          </motion.div>

          {/* Stats grid matching the mockup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-primary/10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-left"
            >
              <h4 className="font-heading font-extrabold text-lg text-dark mb-1">
                Decades of Smile
              </h4>
              <p className="font-body text-sm text-dark/60">
                15+ Years of specialized clinical and orthodontic experience.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-left"
            >
              <h4 className="font-heading font-extrabold text-lg text-dark mb-1">
                Value of Care
              </h4>
              <p className="font-body text-sm text-dark/60">
                Cleanliness and absolute sterilization placed at the first place.
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}
