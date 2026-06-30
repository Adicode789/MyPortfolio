import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Connect', href: '#connect' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menuOpen && overlayRef.current && linksRef.current) {
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out', pointerEvents: 'auto' })
      gsap.fromTo(
        linksRef.current.children,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      )
    } else if (overlayRef.current) {
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, ease: 'power2.in', pointerEvents: 'none' })
    }
  }, [menuOpen])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10"
        style={{ height: '80px' }}
      >
        <a
          href="#"
          className="font-display text-white text-base tracking-wider"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          data-cursor="pointer"
        >
          ADITYA M.
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs uppercase tracking-widest transition-colors duration-200 hover:text-white"
              style={{ color: '#666666' }}
              data-cursor="pointer"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          data-cursor="pointer"
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-px bg-white transition-transform duration-300"
            style={{
              transform: menuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none',
            }}
          />
          <span
            className="block w-6 h-px bg-white transition-opacity duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-px bg-white transition-transform duration-300"
            style={{
              transform: menuOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none',
            }}
          />
        </button>
      </nav>

      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 flex items-center justify-center"
        style={{
          backgroundColor: '#000000',
          opacity: 0,
          pointerEvents: 'none',
        }}
      >
        <div ref={linksRef} className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display text-4xl uppercase tracking-wider text-white hover:text-[#ff2d8f] transition-colors duration-200"
              data-cursor="pointer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
