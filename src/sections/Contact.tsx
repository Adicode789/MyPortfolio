import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Linkedin, Github, Dribbble } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLHeadingElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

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
        leftRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        rightRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rightRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section
      ref={sectionRef}
      id="connect"
      className="relative z-10 section-padding"
      style={{ backgroundColor: '#f4f4f4' }}
    >
      <div className="container-main">
        <h2
          ref={headerRef}
          className="font-display text-section mb-16"
          style={{ color: '#000000', opacity: 0 }}
        >
          LET'S BUILD<br />SOMETHING
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div ref={leftRef} style={{ opacity: 0 }}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label
                  className="text-caption block mb-3"
                  style={{ color: '#666666' }}
                >
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full bg-transparent border-b py-3 text-base outline-none transition-colors duration-200 focus:border-[#ff2d8f]"
                  style={{ borderColor: '#cccccc', color: '#000000' }}
                />
              </div>

              <div>
                <label
                  className="text-caption block mb-3"
                  style={{ color: '#666666' }}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-transparent border-b py-3 text-base outline-none transition-colors duration-200 focus:border-[#ff2d8f]"
                  style={{ borderColor: '#cccccc', color: '#000000' }}
                />
              </div>

              <div>
                <label
                  className="text-caption block mb-3"
                  style={{ color: '#666666' }}
                >
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={4}
                  required
                  className="w-full bg-transparent border-b py-3 text-base outline-none resize-none transition-colors duration-200 focus:border-[#ff2d8f]"
                  style={{ borderColor: '#cccccc', color: '#000000' }}
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="text-sm uppercase tracking-widest text-white px-8 py-4 transition-all duration-200 hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: '#ff2d8f', borderRadius: '4px' }}
                data-cursor="pointer"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          <div ref={rightRef} className="flex flex-col justify-center" style={{ opacity: 0 }}>
            <div className="space-y-8">
              <div>
                <span className="text-caption block mb-2" style={{ color: '#666666' }}>Email</span>
                <a
                  href="mailto:hello@adityamaddheshiya.com"
                  className="text-lg link-underline"
                  style={{ color: '#000000' }}
                  data-cursor="pointer"
                >
                  hello@adityamaddheshiya.com
                </a>
              </div>

              <div>
                <span className="text-caption block mb-2" style={{ color: '#666666' }}>Location</span>
                <span className="text-lg" style={{ color: '#000000' }}>Lucknow, India</span>
              </div>

              <div>
                <span className="text-caption block mb-2" style={{ color: '#666666' }}>Availability</span>
                <span className="text-lg" style={{ color: '#000000' }}>Open for collaborations</span>
              </div>

              <div className="pt-6">
                <span className="text-caption block mb-4" style={{ color: '#666666' }}>Social</span>
                <div className="flex gap-6">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors duration-200 hover:text-[#ff2d8f]"
                    style={{ color: '#000000' }}
                    data-cursor="pointer"
                  >
                    <Linkedin size={18} />
                    <span className="text-sm link-underline">LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors duration-200 hover:text-[#ff2d8f]"
                    style={{ color: '#000000' }}
                    data-cursor="pointer"
                  >
                    <Github size={18} />
                    <span className="text-sm link-underline">GitHub</span>
                  </a>
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors duration-200 hover:text-[#ff2d8f]"
                    style={{ color: '#000000' }}
                    data-cursor="pointer"
                  >
                    <Dribbble size={18} />
                    <span className="text-sm link-underline">Dribbble</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
