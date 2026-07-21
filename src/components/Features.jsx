import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import opImg from '../assets/op.png'

export default function Features() {
  const points = [
    {
      title: "Modern Orthodontic Systems",
      desc: "Advanced bracket systems and custom aligners mapped digitally."
    },
    {
      title: "Personalized Treatment Plans",
      desc: "Every procedure is custom-designed to match your facial anatomy."
    },
    {
      title: "Digital Smile Design Technologies",
      desc: "Preview your transformed smile in high-resolution before starting."
    }
  ]

  return (
    <section className="relative py-24 bg-white overflow-hidden border-t border-primary/5 text-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-16 relative z-10">
        
        {/* Left Column: Details & Checklist (lg:col-span-6) */}
        <div className="lg:col-span-6 text-left">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CLINICAL EXCELLENCE
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl tracking-tight text-dark leading-tight mb-8">
            Clinical Precision, <br />
            <span className="text-primary glow-text-primary">Luxury Setting.</span>
          </h2>
          
          <p className="font-body text-base md:text-lg text-dark/65 leading-relaxed mb-10">
            Our clinic is designed to deliver ultimate orthodontic and dental precision while providing a serene, luxury environment that feels like a hospitality lounge.
          </p>

          <div className="space-y-6">
            {points.map((pt, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex items-start gap-4"
              >
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-lg text-dark">
                    {pt.title}
                  </h4>
                  <p className="font-body text-sm text-dark/60 mt-1">
                    {pt.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Immersive Operatory Photo (lg:col-span-6) */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="reveal-wrapper rounded-[40px] overflow-hidden aspect-[4/3] w-full max-w-xl shadow-2xl border border-primary/5 shadow-primary/5 bg-light-gray"
          >
            <img 
              src={opImg} 
              alt="Luxury Dental Operatory Treatment Room" 
              className="reveal-image w-full h-full object-cover" 
            />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
