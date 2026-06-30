import { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CylindricalImageCarousel from '../three/CylindricalImageCarousel'

gsap.registerPlugin(ScrollTrigger)

interface ShowcaseProps {
  velocity: React.MutableRefObject<number>
}

export default function Showcase({ velocity }: ShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative z-10 section-padding"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="container-main">
        <h2
          ref={headerRef}
          className="font-display text-section text-center mb-16"
          style={{ color: '#000000', opacity: 0 }}
        >
          RECOGNITION & WORK
        </h2>
      </div>

      <div style={{ height: '500px', width: '100%' }}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          <CylindricalImageCarousel velocity={velocity} />
        </Canvas>
      </div>

      <div className="container-main mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { year: '2024', title: 'Best UI Design', org: 'Design Awards India' },
            { year: '2023', title: 'Innovation Award', org: 'Tech Summit' },
            { year: '2023', title: 'Top 10 Portfolio', org: 'Awwwards' },
            { year: '2022', title: 'Excellence in Product', org: 'IXDA' },
          ].map((award) => (
            <div
              key={award.title}
              className="text-center p-6 transition-colors duration-200 hover:bg-gray-50"
              style={{ borderRadius: '4px' }}
            >
              <span className="text-caption block mb-2" style={{ color: '#ff2d8f' }}>{award.year}</span>
              <h4 className="font-display text-lg uppercase tracking-wide mb-1" style={{ color: '#000000' }}>
                {award.title}
              </h4>
              <span className="text-xs" style={{ color: '#666666' }}>{award.org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
