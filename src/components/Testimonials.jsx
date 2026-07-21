import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const reviews = [
    {
      name: "Rohit Sharma",
      role: "Orthodontic Patient",
      rating: 5,
      review: "Dr. Manasi changed my life. Her aligners treatment was completely digital, pain-free, and took only 9 months. The clinic feels more like a luxury lounge than a dentist office!",
      avatar: "RS"
    },
    {
      name: "Ananya Iyer",
      role: "Cosmetic Veneers",
      rating: 5,
      review: "Absolutely incredible experience. The before-after preview was exactly what I got. The care and precision Dr. Manasi takes is rare. Best dental clinic in the region.",
      avatar: "AI"
    },
    {
      name: "Vikram Malhotra",
      role: "Implants & Crown",
      rating: 5,
      review: "I had a complicated dental implant procedure. Dr. Manasi explained every step and used laser surgery. I felt zero pain. Truly state of the art technology.",
      avatar: "VM"
    },
    {
      name: "Sneha Patel",
      role: "Teeth Whitening",
      rating: 5,
      review: "My teeth look natural and incredibly bright. The laser whitening took less than an hour, and there was no sensitivity afterwards. Highly recommend their bespoke care!",
      avatar: "SP"
    },
    {
      name: "Karan Johar",
      role: "Braces treatment",
      rating: 5,
      review: "Top-tier dental practice. Dr. Manasi's orthodontic expertise is unmatched. She helped align my teeth using ceramic braces which were practically invisible.",
      avatar: "KJ"
    }
  ]

  // Duplicate reviews to create infinite marquee loop
  const doubleReviews = [...reviews, ...reviews]

  return (
    <section 
      id="testimonials" 
      className="relative py-24 bg-light-gray overflow-hidden"
    >
      <div className="absolute inset-0 radial-glow-1 opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CHAPTER 7: TRUSTED BY THE COMMUNITY
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            Loved by Patients, <br />
            <span className="text-primary glow-text-primary">Verified by Outcomes.</span>
          </h2>
        </div>
      </div>

      {/* Infinite Horizontal Scroll Marquee */}
      <div className="w-full overflow-hidden flex py-4 relative">
        {/* Shadow overlays for smooth marquee fading edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-light-gray to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-light-gray to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee">
          {doubleReviews.map((rev, i) => (
            <div 
              key={i}
              className="glass-panel border border-primary/5 hover:border-primary/25 rounded-3xl p-8 w-[320px] md:w-[400px] mx-4 flex-shrink-0 text-left hover:scale-[1.02] shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              {/* Star Rating & Google Review Icon */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-0.5 text-amber-400">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 stroke-none animate-pulse" style={{ animationDelay: `${idx * 0.2}s` }} />
                  ))}
                </div>
                {/* Simulated Google Review Badge */}
                <div className="flex items-center gap-1 bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
                  <span className="text-[10px] text-primary font-heading font-extrabold">G</span>
                  <span className="text-[8px] text-dark/60 font-body font-semibold">GOOGLE REVIEW</span>
                </div>
              </div>

              {/* Review Text */}
              <p className="font-body text-sm text-dark/75 leading-relaxed italic mb-8">
                "{rev.review}"
              </p>

              {/* Patient Profile */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-heading font-bold text-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-dark">
                    {rev.name}
                  </h4>
                  <span className="font-body text-[10px] text-dark/50 font-semibold uppercase tracking-wider">
                    {rev.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
