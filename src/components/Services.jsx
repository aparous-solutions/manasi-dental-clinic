import { motion } from 'framer-motion'
import { Sparkles, Activity, ShieldAlert, Heart } from 'lucide-react'

export default function Services() {
  const services = [
    {
      id: "whitening",
      title: "Laser Whitening",
      desc: "Instant color correction using advanced cosmetic lasers. Removes decades of stains, coffee spots, and enamel discoloration in a single session.",
      badge: "COSMETIC",
      icon: Sparkles,
      // Render clean custom interactive SVG for Whitening
      renderAnimation: () => (
        <div className="relative w-28 h-28 flex items-center justify-center bg-dark/5 rounded-2xl overflow-hidden group-hover:bg-primary/10 transition-colors duration-500">
          {/* Sparkles sweeping flash */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          <svg className="w-16 h-16 transition-all duration-500 fill-dark/10 stroke-dark/40 group-hover:fill-white group-hover:stroke-accent group-hover:drop-shadow-[0_0_15px_rgba(111,220,207,1)]" viewBox="0 0 512 512">
            <path d="M414.7 93.3C385.7 64.3 346.3 54.1 306.9 62.7 290.4 66.3 273.7 73.5 256 73.5s-34.4-7.2-50.9-10.8c-39.4-8.6-78.8 1.6-107.8 30.6C54.1 136.5 45 194.5 70.9 248.8c18.5 38.8 50.1 72.3 75.9 106.3 18.2 24.1 35.8 49 51 75.2 12.3 21.2 23 43.7 39.8 59.9 5 4.8 11.7 7.5 18.4 7.5h.1c6.8 0 13.4-2.7 18.4-7.5 16.8-16.2 27.5-38.7 39.8-59.9 15.2-26.2 32.8-51.1 51-75.2 25.8-34 57.4-67.5 75.9-106.3 25.9-54.3 16.8-112.3-27.1-155.5z" />
          </svg>
          {/* Star sparkle overlay */}
          <Sparkles className="absolute top-4 right-4 w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
        </div>
      )
    },
    {
      id: "root-canal",
      title: "Root Canal Therapy",
      desc: "Microscopic endodontic therapy designed to save infected teeth. Safe, pain-free nerve extraction and biological sealing of roots.",
      badge: "ENDODONTICS",
      icon: Activity,
      renderAnimation: () => (
        <div className="relative w-28 h-28 flex items-center justify-center bg-dark/5 rounded-2xl overflow-hidden group-hover:bg-primary/10 transition-colors duration-500">
          <svg className="w-16 h-16 stroke-dark/40 fill-none" viewBox="0 0 100 100">
            {/* Split Tooth outlines */}
            <path 
              d="M30,30 C35,20 45,20 50,28 C55,20 65,20 70,30 C75,45 65,65 58,75 L50,85 L42,75 C35,65 25,45 30,30 Z" 
              className="fill-dark/10 group-hover:fill-primary/5 group-hover:stroke-primary transition-colors duration-500" 
              strokeWidth="2"
            />
            {/* Nerve canal - red path changing to blue/white on hover */}
            <path 
              d="M50,28 L50,60 C50,70 46,75 42,75" 
              className="stroke-red-500 group-hover:stroke-accent group-hover:translate-y-2 transition-all duration-700" 
              strokeWidth="3" 
            />
            <path 
              d="M50,28 L50,60 C50,70 54,75 58,75" 
              className="stroke-red-500 group-hover:stroke-accent group-hover:-translate-y-1 transition-all duration-700" 
              strokeWidth="3" 
            />
          </svg>
          <div className="absolute bottom-2 font-heading text-[10px] text-red-500 font-bold group-hover:text-accent transition-colors duration-500">
            ACTIVE CANAL
          </div>
        </div>
      )
    },
    {
      id: "braces",
      title: "Orthodontics & Braces",
      desc: "Structural correction using customized orthodontic aligners and high-end aesthetic ceramic braces. Tailored for both kids and adults.",
      badge: "ORTHODONTICS",
      icon: ShieldAlert,
      renderAnimation: () => (
        <div className="relative w-28 h-28 flex items-center justify-center bg-dark/5 rounded-2xl overflow-hidden group-hover:bg-primary/10 transition-colors duration-500">
          <svg className="w-16 h-16 stroke-dark/40 fill-none" viewBox="0 0 100 100">
            <path d="M25,35 C30,25 40,25 50,32 C60,25 70,25 75,35 C80,50 70,70 62,80 L50,90 L38,80 C30,70 20,50 25,35 Z" className="fill-dark/5 group-hover:stroke-primary transition-colors duration-500" strokeWidth="2" />
            {/* Braces Bracket (slides into view on hover) */}
            <rect 
              x="42" y="45" width="16" height="12" rx="2" 
              className="fill-dark/20 stroke-dark/50 group-hover:fill-accent group-hover:stroke-accent transition-all duration-500 transform group-hover:scale-110" 
              strokeWidth="1.5"
            />
            {/* Braces Wire line */}
            <line 
              x1="20" y1="51" x2="80" y2="51" 
              className="stroke-dark/30 group-hover:stroke-accent transition-all duration-500 transform scale-x-0 group-hover:scale-x-100 origin-center" 
              strokeWidth="2.5" 
            />
          </svg>
        </div>
      )
    },
    {
      id: "implants",
      title: "Dental Implants",
      desc: "Permanent titanium replacement posts for missing teeth. Custom-fabricated crowns that look, feel, and function exactly like natural teeth.",
      badge: "RESTORATIVE",
      icon: Heart,
      renderAnimation: () => (
        <div className="relative w-28 h-28 flex items-center justify-center bg-dark/5 rounded-2xl overflow-hidden group-hover:bg-primary/10 transition-colors duration-500">
          <svg className="w-16 h-16 stroke-dark/40 fill-none" viewBox="0 0 100 100">
            {/* Gum Line */}
            <path d="M15,80 C30,70 70,70 85,80" className="stroke-dark/40 group-hover:stroke-primary/50 transition-colors duration-500" strokeWidth="2" />
            {/* Titanium Screw Post (slides up from gum line on hover) */}
            <path 
              d="M50,55 L50,75 M46,60 L54,60 M46,67 L54,67 M46,74 L54,74" 
              className="stroke-dark/50 group-hover:stroke-accent group-hover:translate-y-[-5px] transition-transform duration-500" 
              strokeWidth="2.5" 
            />
            {/* Crown (slides down from top on hover) */}
            <path 
              d="M38,30 C42,22 47,22 50,28 C53,22 58,22 62,30 C65,38 60,52 50,52 C40,52 35,38 38,30 Z" 
              className="fill-dark/10 group-hover:fill-primary/20 group-hover:stroke-primary group-hover:translate-y-[8px] transition-all duration-500" 
              strokeWidth="2" 
            />
          </svg>
        </div>
      )
    }
  ]

  return (
    <section 
      id="services" 
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16 md:mb-24">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CHAPTER 4: ELITE ORAL SOLUTIONS
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            Innovative Dental Care, <br />
            <span className="text-primary glow-text-primary">Masterfully Delivered.</span>
          </h2>
          <p className="font-body text-base md:text-lg text-dark/60 mt-6 leading-relaxed">
            We reject the clinical, sterile approach. Every service is a combination of advanced digital methodology and dedicated cosmetic precision. Hover over a service to see it in action.
          </p>
        </div>

        {/* Services Glass Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                className="glass-panel hover:bg-secondary/40 border border-primary/10 rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-start gap-8 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group cursor-pointer"
              >
                {/* Custom Animation visual */}
                <div className="flex-shrink-0">
                  {svc.renderAnimation()}
                </div>

                {/* Details */}
                <div className="text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-primary/5 text-primary text-[10px] font-heading font-extrabold tracking-widest px-3 py-1 rounded-full border border-primary/10">
                      {svc.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl md:text-2xl text-dark mb-4 group-hover:text-primary transition-colors duration-300">
                    {svc.title}
                  </h3>

                  <p className="font-body text-sm md:text-base text-dark/60 leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
