import { motion } from 'framer-motion'
import receptionImg from '../assets/reception.png'
import opImg from '../assets/op.png'
import exteriorImg from '../assets/exterior.png'

export default function Gallery() {
  const galleryItems = [
    {
      img: receptionImg,
      title: "Luminous Reception",
      subtitle: "A warm, hospitality-inspired welcome area designed with custom oak and soft amber lighting to alleviate dental anxiety.",
      tag: "THE LOUNGE",
      span: "md:col-span-4"
    },
    {
      img: opImg,
      title: "Hyper-Modern Operatory",
      subtitle: "Equipped with floor-to-ceiling gardens, low-dose digital diagnostic machinery, and orthopedic comfort chairs.",
      tag: "CLINICAL ROOM",
      span: "md:col-span-4"
    },
    {
      img: exteriorImg,
      title: "Twilight Facade",
      subtitle: "An architectural statement in the heart of the medical district. Dr. Manasi's state of the art dental institute.",
      tag: "EXTERIOR",
      span: "md:col-span-4"
    }
  ]

  return (
    <section 
      id="gallery" 
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16 md:mb-24">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CHAPTER 8: STUDIO GALLERY
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            Designed for Healing, <br />
            <span className="text-primary glow-text-primary">Optimized for Comfort.</span>
          </h2>
          <p className="font-body text-base md:text-lg text-dark/60 mt-6 leading-relaxed">
            Our physical environment is as carefully constructed as our clinical treatments. We believe a luxurious, peaceful setting is essential to biological recovery.
          </p>
        </div>

        {/* Storytelling Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              className={`${item.span} flex flex-col group cursor-pointer text-left`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              {/* Image Frame */}
              <div className="reveal-wrapper rounded-[32px] overflow-hidden aspect-[3/4] bg-dark relative mb-6 shadow-xl shadow-primary/5 border border-primary/5">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="reveal-image w-full h-full object-cover" 
                />
                
                {/* Floating details overlay */}
                <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md border border-white/40 px-4 py-1.5 rounded-full z-10">
                  <span className="font-heading font-extrabold text-[10px] text-primary tracking-widest uppercase">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="px-2">
                <h3 className="font-heading font-bold text-xl md:text-2xl text-dark group-hover:text-primary transition-colors duration-300 mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-dark/65 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
