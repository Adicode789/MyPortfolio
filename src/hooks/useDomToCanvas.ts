import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import html2canvas from 'html2canvas'

export function useDomToCanvas(domRef: React.RefObject<HTMLElement | null>) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null)
  const lastHashRef = useRef('')

  useEffect(() => {
    const capture = async () => {
      if (!domRef.current) return
      const el = domRef.current
      const html = el.innerHTML
      if (html === lastHashRef.current) return
      lastHashRef.current = html

      try {
        const canvas = await html2canvas(el, {
          backgroundColor: null,
          scale: 2,
          logging: false,
          useCORS: true,
        })
        const tex = new THREE.CanvasTexture(canvas)
        tex.needsUpdate = true
        setTexture(tex)
      } catch (e) {
        console.warn('html2canvas capture failed:', e)
      }
    }

    const interval = setInterval(capture, 300)
    return () => clearInterval(interval)
  }, [domRef])

  return texture
}
