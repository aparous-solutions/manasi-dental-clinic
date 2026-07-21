import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      
      // The small dot follows instantly
      dot.style.left = `${mouseX}px`
      dot.style.top = `${mouseY}px`
    }

    window.addEventListener('mousemove', onMouseMove)

    // Smooth lag effect for the outer ring using requestAnimationFrame
    let isMoving = true
    const animateCursor = () => {
      if (!isMoving) return
      
      // Linear interpolation (lerp)
      const dX = mouseX - cursorX
      const dY = mouseY - cursorY
      cursorX += dX * 0.15
      cursorY += dY * 0.15

      cursor.style.left = `${cursorX}px`
      cursor.style.top = `${cursorY}px`

      requestAnimationFrame(animateCursor)
    }
    
    const animationFrameId = requestAnimationFrame(animateCursor)

    // Hover effect event listeners
    const addHoverClass = () => {
      cursor.classList.add('custom-cursor-hover')
    }
    const removeHoverClass = () => {
      cursor.classList.remove('custom-cursor-hover')
    }

    const attachListeners = () => {
      const hoverables = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .hover-cursor-grow')
      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', addHoverClass)
        el.addEventListener('mouseleave', removeHoverClass)
      })
    }

    // Attach listeners on mount
    attachListeners()

    // Re-attach listeners periodically as DOM might update
    const intervalId = setInterval(attachListeners, 1500)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animationFrameId)
      clearInterval(intervalId)
      isMoving = false
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      <div ref={dotRef} className="custom-cursor-dot hidden md:block" />
    </>
  )
}
