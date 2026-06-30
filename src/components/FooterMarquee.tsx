import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export default function FooterMarquee() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const tl = gsap.timeline({ repeat: -1 })
    tl.to(track, {
      xPercent: -50,
      duration: 20,
      ease: 'none',
    })

    return () => {
      tl.kill()
    }
  }, [])

  const text = 'DESIGN \u2022 ENGINEER \u2022 ITERATE \u2022 '
  const repeated = text.repeat(8)

  return (
    <div className="w-full overflow-hidden py-10" style={{ backgroundColor: '#000000' }}>
      <div
        ref={trackRef}
        className="font-display whitespace-nowrap uppercase"
        style={{
          fontSize: 'clamp(4rem, 10vw, 8rem)',
          color: '#161b22',
          lineHeight: 1,
        }}
      >
        {repeated}
      </div>
      <div className="container-main flex items-center justify-between mt-10">
        <span className="text-caption" style={{ color: '#666666' }}>
          &copy; 2025 Aditya Maddheshiya
        </span>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="text-caption link-underline transition-colors duration-200 hover:text-white"
          style={{ color: '#666666' }}
          data-cursor="pointer"
        >
          Back to Top
        </a>
      </div>
    </div>
  )
}
