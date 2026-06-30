import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import FooterMarquee from './components/FooterMarquee'
import Hero from './sections/Hero'
import About from './sections/About'
import Showcase from './sections/Showcase'
import Services from './sections/Services'
import Contact from './sections/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const scrollProgress = useRef(0)
  const scrollVelocity = useRef(0)
  const carouselVelocity = useRef(0)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ({ progress, velocity }: { progress: number; velocity: number }) => {
      scrollProgress.current = progress
      scrollVelocity.current = velocity
      carouselVelocity.current = velocity

      // Decay velocity for spiral
      ScrollTrigger.update()
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <Navigation />

      <main>
        <Hero scrollProgress={scrollProgress} scrollVelocity={scrollVelocity} />
        <About />
        <Showcase velocity={carouselVelocity} />
        <Services />
        <Contact />
      </main>

      <footer>
        <FooterMarquee />
      </footer>
    </>
  )
}
