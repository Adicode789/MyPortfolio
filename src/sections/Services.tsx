import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus, Minus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Product Design',
    description: 'End-to-end product design from concept to launch. I create user-centered digital products that solve real problems while delivering delightful experiences.',
    skills: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems'],
  },
  {
    title: 'UI/UX Engineering',
    description: 'Bridging design and development with component-based UI architecture. I build scalable, accessible interfaces that perform beautifully across all devices.',
    skills: ['Component Libraries', 'Accessibility (WCAG)', 'Responsive Design', 'Motion Design', 'Design Tokens'],
  },
  {
    title: 'Frontend Development',
    description: 'Crafting performant, interactive web experiences using modern frameworks and technologies. From static sites to complex web applications.',
    skills: ['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'Performance Optimization'],
  },
  {
    title: 'Prototyping & Motion',
    description: 'Bringing ideas to life through high-fidelity interactive prototypes and motion design. Validate concepts before investing in full development.',
    skills: ['Figma Prototyping', 'Framer Motion', 'GSAP', 'Lottie Animations', 'Micro-interactions'],
  },
]

const partners = [
  'Google', 'Microsoft', 'Adobe', 'Figma', 'Vercel', 'GitHub', 'Stripe', 'Notion',
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLHeadingElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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

      gsap.fromTo(
        '.service-row',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.service-row',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        '.partner-logo',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.partner-logo',
            start: 'top 90%',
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
      id="services"
      className="relative z-10 section-padding"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="container-main">
        <h2
          ref={headerRef}
          className="font-display text-section text-white mb-16"
          style={{ opacity: 0 }}
        >
          SERVICES
        </h2>

        <div className="mb-20">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-row"
              style={{
                borderTop: '1px solid #30363d',
                opacity: 0,
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-8 group"
                data-cursor="pointer"
              >
                <h3
                  className="font-display uppercase text-left transition-colors duration-200 group-hover:text-white"
                  style={{
                    fontSize: 'clamp(2rem, 6vw, 5rem)',
                    color: openIndex === i ? '#ffffff' : '#666666',
                    lineHeight: 1,
                  }}
                >
                  {service.title}
                </h3>
                <span className="flex-shrink-0 ml-6">
                  {openIndex === i ? (
                    <Minus size={24} color="#ffffff" />
                  ) : (
                    <Plus size={24} color="#666666" />
                  )}
                </span>
              </button>

              <div
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: openIndex === i ? '400px' : '0',
                  opacity: openIndex === i ? 1 : 0,
                }}
              >
                <div className="pb-8 pl-0 md:pl-4">
                  <p
                    className="text-base font-light leading-relaxed mb-6 max-w-2xl"
                    style={{ color: '#cccccc' }}
                  >
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.skills.map((skill) => (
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
          ))}
          <div style={{ borderTop: '1px solid #30363d' }} />
        </div>

        <div>
          <h4 className="text-caption mb-8" style={{ color: '#666666' }}>Trusted By</h4>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {partners.map((partner) => (
              <div
                key={partner}
                className="partner-logo flex items-center justify-center py-4 transition-opacity duration-200 hover:opacity-100"
                style={{ opacity: 0.4 }}
              >
                <span
                  className="font-display text-sm uppercase tracking-wider"
                  style={{ color: '#666666' }}
                >
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
