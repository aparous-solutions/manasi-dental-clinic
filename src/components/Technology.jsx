import { motion } from 'framer-motion'
import { Cpu, ShieldCheck, Zap, Scan } from 'lucide-react'

export default function Technology() {
  const techItems = [
    {
      title: "Digital Dentistry",
      desc: "Intraoral 3D scanners bypass traditional dental putty to construct an exact virtual mesh of your mouth with sub-millimeter precision.",
      icon: Scan,
      tag: "3D MESH SCANNING"
    },
    {
      title: "Advanced Lasers",
      desc: "Soft tissue lasers allow suture-free surgery, targeted plaque destruction, and virtually bleeding-free root cleaning.",
      icon: Zap,
      tag: "BIO-STIMULATION"
    },
    {
      title: "Low-Dose Digital X-Ray",
      desc: "Instant diagnostic imaging that emits up to 90% less radiation than standard dental film, ensuring complete neurological safety.",
      icon: Cpu,
      tag: "LOW RADIATION"
    },
    {
      title: "Class B Sterilization",
      desc: "Triple-pulse vacuum autoclaves guarantee 100% molecular sterilization of all diagnostic and surgical instruments.",
      icon: ShieldCheck,
      tag: "HEPA CERTIFIED"
    }
  ]

  return (
    <section 
      id="technology" 
      className="relative py-24 md:py-32 bg-light-gray text-dark overflow-hidden border-t border-primary/5"
    >
      {/* Subtle light background visual details */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] rounded-full radial-glow-1 opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[55vw] h-[55vw] rounded-full radial-glow-2 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16 md:mb-24">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CHAPTER 5: ADVANCED CLINICAL TECHNOLOGY
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            Clinical Precision, <br />
            <span className="text-primary glow-text-primary">Modern Standards.</span>
          </h2>
          <p className="font-body text-base md:text-lg text-dark/65 mt-6 leading-relaxed">
            By integrating surgical lasers and high-speed intraoral 3D mesh rendering, we make dental visits shorter, fully visible, and pain-free.
          </p>
        </div>

        {/* Light Glass Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techItems.map((tech, i) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className="glass-panel hover:bg-secondary/40 border border-primary/10 hover:border-primary/25 rounded-[24px] p-8 flex flex-col justify-between hover:scale-[1.03] shadow-lg shadow-primary/5 transition-all duration-500 group relative overflow-hidden"
              >
                {/* Glowing hover card corner light */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10 text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-xl text-dark mb-4">
                    {tech.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-xs md:text-sm text-dark/65 leading-relaxed mb-6">
                    {tech.desc}
                  </p>
                </div>

                {/* Subtag */}
                <span className="font-heading font-bold text-[10px] tracking-widest text-primary/50 group-hover:text-primary transition-colors duration-300 uppercase block text-left">
                  {tech.tag}
                </span>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
