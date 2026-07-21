import { motion } from 'framer-motion'
import { Scan, Smile, Shield } from 'lucide-react'

export default function Journey() {
  const steps = [
    {
      title: "Precision Analysis",
      desc: "Using 3D scanner technology to map dental structures for ultimate orthodontic and clinical planning.",
      icon: Scan,
      badge: "TECHNOLOGY"
    },
    {
      title: "Gentle Comfort",
      desc: "Relax with comfortable, stress-free procedures designed to make your dental visit anxiety-free.",
      icon: Smile,
      badge: "EXPERIENCE"
    },
    {
      title: "Lumineer Detail",
      desc: "Perfect alignment with customized aligners. Premium materials, high durability, and visually matching.",
      icon: Shield,
      badge: "MATERIALS"
    }
  ]

  return (
    <section 
      id="journey" 
      className="relative py-24 bg-white overflow-hidden border-t border-primary/5 text-dark"
    >
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full radial-glow-1 opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            THE PROCESS
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            The journey to oral Perfection
          </h2>
        </div>

        {/* The 3 Cards (Side-by-side) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="glass-panel border border-primary/10 rounded-[32px] p-8 md:p-10 flex flex-col items-center text-center hover:scale-[1.03] hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:border-primary/25 cursor-pointer group"
              >
                {/* Icon Circle */}
                <div className="w-16 h-16 bg-primary/5 border border-primary/10 rounded-full flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Badge */}
                <span className="text-primary/50 text-[10px] font-heading font-extrabold tracking-widest uppercase mb-3">
                  {step.badge}
                </span>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl md:text-2xl text-dark mb-4 group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm md:text-base text-dark/60 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
