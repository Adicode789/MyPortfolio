import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '05+', label: 'Years Experience' },
  { value: '40+', label: 'Projects' },
  { value: '12', label: 'Awards' },
]

const skills = [
  'Figma', 'React', 'Three.js', 'WebGL', 'UI/UX Design', 'Product Design', 'Front-end Development',
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statementRef = useRef<HTMLParagraphElement>(null)
  const bioLeftRef = useRef<HTMLDivElement>(null)
  const bioRightRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        statementRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        bioLeftRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bioLeftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        bioRightRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bioRightRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        statsRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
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
      id="about"
      className="relative z-10 section-padding"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="container-main">
        <h2
          ref={headingRef}
          className="font-display text-section text-white mb-12"
          style={{ opacity: 0 }}
        >
          ABOUT
        </h2>

        <p
          ref={statementRef}
          className="font-display text-white mb-20 max-w-4xl"
          style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: 0,
          }}
        >
          CRAFTING DIGITAL EXPERIENCES THAT MERGE ENGINEERING PRECISION WITH DESIGN INTUITION.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-20">
          <div ref={bioLeftRef} style={{ opacity: 0 }}>
            <div
              className="w-full aspect-[3/4] mb-8 overflow-hidden"
              style={{ backgroundColor: '#161b22', borderRadius: '4px' }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-1/2 h-1/2 opacity-30">
                  <circle cx="100" cy="70" r="35" fill="none" stroke="white" strokeWidth="1.5" />
                  <path d="M40 180 Q100 120 160 180" fill="none" stroke="white" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>

          <div ref={bioRightRef} className="flex flex-col justify-center" style={{ opacity: 0 }}>
            <p className="text-base font-light leading-relaxed mb-6" style={{ color: '#cccccc' }}>
              I'm Aditya Maddheshiya, a Product Design Engineer pursuing my B.Tech in Information Technology from AKTU Lucknow. I bridge the gap between design vision and technical execution, creating products that are both beautiful and functional.
            </p>
            <p className="text-base font-light leading-relaxed mb-6" style={{ color: '#cccccc' }}>
              My approach combines deep technical knowledge with an eye for aesthetics. I specialize in UI/UX design, front-end development, and product strategy — turning complex problems into elegant, user-centered solutions.
            </p>
            <p className="text-base font-light leading-relaxed mb-8" style={{ color: '#cccccc' }}>
              From conceptualizing design systems to implementing interactive prototypes with WebGL and Three.js, I thrive at the intersection of creativity and code.
            </p>

            <div>
              <h4 className="text-caption mb-4" style={{ color: '#666666' }}>Technical Tools</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 border transition-colors duration-200 hover:border-[#ff2d8f] hover:text-[#ff2d8f]"
                    style={{ color: '#666666', borderColor: '#30363d' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div ref={statsRef} className="grid grid-cols-3 gap-8 pt-12" style={{ borderTop: '1px solid #30363d' }}>
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <span className="font-display text-4xl md:text-5xl text-white block mb-2">{stat.value}</span>
              <span className="text-caption" style={{ color: '#666666' }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
