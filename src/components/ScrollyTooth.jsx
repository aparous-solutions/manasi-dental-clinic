import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import toothImg from '../assets/tooth_3d.png'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollyTooth() {
  const toothContainerRef = useRef(null)
  const toothImgRef = useRef(null)

  useEffect(() => {
    const toothContainer = toothContainerRef.current
    const toothImgElement = toothImgRef.current

    if (!toothContainer || !toothImgElement) return

    // GSAP ScrollTrigger timeline
    // This timeline binds the tooth's properties to the scroll progress of the hero section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#hero-trigger',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5, // Smooth physics-based scrubbing
        invalidateOnRefresh: true,
      }
    })

    // Animate tooth from initial center state to its final hero state
    tl.fromTo(toothImgElement, 
      {
        scale: 1.6,
        rotation: -25,
        x: '0vw',
        y: '0vh',
      },
      {
        scale: 0.65,
        rotation: 380, // Rotate a full circle + some angle
        x: '25vw', // Move to the right side of the screen
        y: '10vh', // Adjust height
        ease: 'power2.inOut',
      }
    )

    // Mobile responsive adjustments
    const mm = gsap.matchMedia()
    mm.add('(max-width: 1024px)', () => {
      // On mobile/tablet, the tooth scales down but stays centered above the text
      gsap.killTweensOf(toothImgElement)
      const tlMobile = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero-trigger',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        }
      })

      tlMobile.fromTo(toothImgElement, 
        {
          scale: 1.1,
          rotation: -15,
          x: '0vw',
          y: '-10vh',
        },
        {
          scale: 0.45,
          rotation: 360,
          x: '0vw', // Centered
          y: '-30vh', // Move above the hero text
          ease: 'power2.inOut',
        }
      )
    })

    return () => {
      tl.kill()
      mm.revert()
    }
  }, [])

  return (
    <div 
      ref={toothContainerRef} 
      className="fixed inset-0 w-full h-screen pointer-events-none z-30 flex items-center justify-center"
    >
      <img
        ref={toothImgRef}
        src={toothImg}
        alt="White Ceramic 3D Tooth"
        className="w-[500px] h-[500px] object-contain mix-blend-multiply drop-shadow-[0_15px_30px_rgba(15,95,255,0.08)]"
      />
    </div>
  )
}
