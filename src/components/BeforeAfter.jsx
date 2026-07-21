import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import beforeImg from '../assets/before.png'
import afterImg from '../assets/after.png'

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50) // Percentage of visibility
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percentage)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    if (e.touches && e.touches.length > 0) {
      handleMove(e.touches[0].clientX)
    }
  }

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [])

  return (
    <section 
      id="before-after" 
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16 md:mb-20">
          <span className="text-primary font-heading font-bold tracking-widest text-xs uppercase mb-3 block">
            CHAPTER 6: SMILE TRANSFORMATIONS
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl tracking-tight text-dark leading-tight">
            Every Smile <br />
            <span className="text-primary glow-text-primary">Tells A New Story.</span>
          </h2>
          <p className="font-body text-base md:text-lg text-dark/65 mt-6 leading-relaxed">
            Drag the handle to witness the transition from alignment corrections to pristine dental brilliance. Crafted by Dr. Manasi's dedicated treatment systems.
          </p>
        </div>

        {/* Drag Comparison Slider Container */}
        <div className="flex justify-center">
          <div 
            ref={containerRef}
            className="relative w-full max-w-4xl aspect-[16/10] md:aspect-[16/9] rounded-[32px] overflow-hidden shadow-2xl border border-primary/5 select-none cursor-ew-resize"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* Before Image (Bottom Layer) */}
            <img 
              src={beforeImg} 
              alt="Crooked teeth with braces" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute bottom-6 left-6 bg-dark/70 text-white font-heading text-xs font-bold px-4 py-2 rounded-full backdrop-blur-md">
              BEFORE: ACTIVE ORTHODONTICS
            </div>

            {/* After Image (Top Layer, clipped by slider width) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img 
                src={afterImg} 
                alt="Perfect white straight teeth" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
              />
              <div className="absolute bottom-6 right-6 bg-primary/80 text-white font-heading text-xs font-bold px-4 py-2 rounded-full backdrop-blur-md">
                AFTER: SMILE RESTORED
              </div>
            </div>

            {/* Slider Divider Bar */}
            <div 
              className="absolute top-0 bottom-0 w-[3px] bg-white cursor-ew-resize pointer-events-none z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Drag Handle Knob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-2 border-primary rounded-full flex items-center justify-center shadow-lg pointer-events-none">
                <svg className="w-5 h-5 text-primary fill-current" viewBox="0 0 24 24">
                  <path d="M8 7l-5 5 5 5V7zm8 0l5 5-5 5V7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
