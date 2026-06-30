import { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import KineticCardSpiral from '../three/KineticCardSpiral'

interface HeroProps {
  scrollProgress: React.MutableRefObject<number>
  scrollVelocity: React.MutableRefObject<number>
}

export default function Hero({ scrollProgress, scrollVelocity }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(eyebrowRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(titleRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.3')
      .fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.5')
      .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3')

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={heroRef}
      id="work"
      className="relative"
      style={{ height: '300vh', backgroundColor: '#000000' }}
    >
      {/* 3D Canvas - Fixed background */}
      <div
        className="fixed inset-0 z-[1]"
        style={{ pointerEvents: 'none' }}
      >
        <Canvas
          orthographic
          camera={{ zoom: 80, position: [0, 0, 100] }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <KineticCardSpiral scrollProgress={scrollProgress} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>

      {/* Left sticky text */}
      <div
        className="sticky top-0 left-0 z-10 flex flex-col justify-center"
        style={{
          height: '100vh',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        <div className="max-w-xl">
          <span
            ref={eyebrowRef}
            className="text-caption block mb-4"
            style={{ color: '#666666', opacity: 0 }}
          >
            Product Design Engineer
          </span>
          <h1
            ref={titleRef}
            className="font-display text-hero text-white mb-6"
            style={{ opacity: 0 }}
          >
            <span className="block">ADITYA</span>
            <span className="block" style={{ paddingLeft: 'clamp(1rem, 5vw, 4rem)' }}>
              MADDHESHIYA
            </span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-base mb-8"
            style={{ color: '#666666', opacity: 0 }}
          >
            B.Tech IT, AKTU Lucknow
          </p>
          <a
            ref={ctaRef}
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="text-sm uppercase tracking-widest text-white link-underline inline-block"
            style={{ opacity: 0 }}
            data-cursor="pointer"
          >
            View Selected Works
          </a>
        </div>
      </div>
    </section>
  )
}
