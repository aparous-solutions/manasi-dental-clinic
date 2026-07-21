import { useEffect, useRef } from 'react'
import { Star, ShieldCheck, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import toothImg from '../assets/tooth_3d.png'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef(null)
  const cardRef = useRef(null)
  const toothRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const card = cardRef.current
    const tooth = toothRef.current
    const title = titleRef.current
    const content = contentRef.current

    if (!container || !card || !tooth || !title || !content) return

    // Calculate delta coordinates between card center and viewport center
    const getOffsets = () => {
      // Temporarily reset scroll to get stable viewport coordinates
      const scrollY = window.scrollY
      window.scrollTo(0, 0)

      const rectCard = card.getBoundingClientRect()
      const cardCenterX = rectCard.left + rectCard.width / 2
      const cardCenterY = rectCard.top + rectCard.height / 2
      const screenCenterX = window.innerWidth / 2
      const screenCenterY = window.innerHeight / 2

      window.scrollTo(0, scrollY)

      return {
        x: screenCenterX - cardCenterX,
        y: screenCenterY - cardCenterY
      }
    }

    const offsets = getOffsets()

    // GSAP ScrollTrigger timeline to bind scrollytelling to the scroll of the trigger container
    // Using CSS sticky for native pinning, GSAP scrubs the timeline over the track
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top+=80', // Starts when Hero trigger top matches bottom of navbar
        end: 'bottom bottom', // Ends when the bottom of Hero trigger is reached
        scrub: 1.2,
        invalidateOnRefresh: true,
      }
    })

    // 1. Initial State: Center massive rotating tooth and center title
    // 2. Animate: Scale down, translate, rotate tooth to land inside right-side card,
    //    fade out center title, fade in details content.
    tl.fromTo(tooth,
      {
        x: offsets.x,
        y: offsets.y,
        scale: 2.2,
        rotation: -25,
      },
      {
        x: 0,
        y: 0,
        scale: 0.85,
        rotation: 360,
        ease: 'power2.inOut',
      },
      0
    )

    tl.fromTo(title,
      { opacity: 1, scale: 1 },
      { opacity: 0, scale: 0.95, ease: 'power2.inOut' },
      0
    )

    tl.fromTo(content,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, ease: 'power2.out' },
      0.3
    )

    const handleResize = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      tl.kill()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div 
      ref={containerRef} 
      id="hero-trigger" 
      className="relative w-full h-[140vh] bg-white text-dark overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] rounded-full radial-glow-1 opacity-70 pointer-events-none" />
      
      {/* Sticky viewport container offset by navbar height (80px) */}
      {/* Sticks natively to avoid GSAP spacer collapse and Lenis scrolljacking conflicts */}
      <div className="sticky top-[80px] w-full h-[calc(100vh-80px)] flex items-start justify-center z-20 pt-32 lg:pt-44 pb-12">
        
        {/* Giant Centered Headline: "Every Smile Begins With Trust." (Chapter 1 opening) */}
        <div 
          ref={titleRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-30"
        >
          <span className="inline-block text-primary font-heading font-semibold tracking-widest text-xs uppercase mb-4">
            CHAPTER 1: THE BEGINNING
          </span>
          <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none text-dark">
            Every Smile <br />
            Begins With <span className="text-primary glow-text-primary">Trust.</span>
          </h1>
          <p className="text-dark/30 font-body text-xs mt-8 tracking-widest uppercase animate-pulse font-bold">
            Scroll to begin the experience
          </p>
        </div>

        {/* Hero two-column grid structure */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 z-20">
          
          {/* Details Content (Left Column) - Fades in on scroll */}
          <div 
            ref={contentRef}
            className="max-w-xl text-left pointer-events-auto opacity-0"
          >
            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 rounded-full mb-6">
              <div className="flex gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500 stroke-none" />
                ))}
              </div>
              <span className="font-body text-xs text-dark/80 font-semibold">
                5.0 Rated by 450+ Patients
              </span>
            </div>

            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight text-dark mb-6">
              Every Smile <br />
              Deserves <span className="text-primary glow-text-primary">Expert Care.</span>
            </h2>
            
            <p className="font-body text-base md:text-lg text-dark/65 leading-relaxed mb-8">
              Welcome to Dr. Manasi's Dental Clinic & Orthodontic Center. Experience clinical precision and orthodontic mastery served in a luxury environment designed to maximize your comfort.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-dark text-white px-8 py-4 rounded-full font-heading font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20 hover-cursor-grow"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => scrollToSection('journey')}
                className="flex items-center justify-center gap-2 bg-secondary hover:bg-primary/10 text-primary border border-primary/10 px-8 py-4 rounded-full font-heading font-semibold transition-colors duration-300 hover-cursor-grow"
              >
                <span>Explore The Journey</span>
              </button>
            </div>

            {/* Micro highlights */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-primary/10 text-dark/50 text-xs">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span className="font-semibold text-dark/70">Certified Orthodontics</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span className="font-semibold text-dark/70">Advanced Laser Care</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pinned Card for the ScrollyTooth to land inside! */}
          <div className="flex items-center justify-center">
            {/* The Target Card: identical to the mockup background box */}
            <div 
              ref={cardRef}
              className="relative w-[320px] h-[320px] md:w-[360px] md:h-[360px] bg-gradient-to-br from-secondary to-white border border-primary/10 rounded-[48px] flex items-center justify-center shadow-xl shadow-primary/5 p-8"
            >
              {/* Radial card glow */}
              <div className="absolute inset-4 rounded-full bg-primary/5 blur-2xl pointer-events-none z-0" />
              
              {/* Tooth image element: Absolutely positioned, animated local to this card container */}
              <img
                ref={toothRef}
                src={toothImg}
                alt="White Ceramic 3D Tooth"
                className="w-[240px] h-[240px] object-contain mix-blend-multiply drop-shadow-[0_15px_30px_rgba(15,95,255,0.06)] z-10"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
