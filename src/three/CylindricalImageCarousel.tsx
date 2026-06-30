import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const IMAGE_COUNT = 10
const RADIUS = 4
const ANGLE_STEP = (2 * Math.PI) / IMAGE_COUNT

const projectImages = [
  { name: 'Mobile App UI', color: '#2a2a2a' },
  { name: 'Dashboard', color: '#333333' },
  { name: 'SaaS Landing', color: '#1a1a2e' },
  { name: 'Product Render', color: '#252525' },
  { name: 'E-Commerce', color: '#2d2d2d' },
  { name: 'Portfolio Site', color: '#222222' },
  { name: 'Design System', color: '#303030' },
  { name: 'Analytics App', color: '#282828' },
  { name: 'Social Platform', color: '#353535' },
  { name: 'AI Interface', color: '#1f1f1f' },
]

interface CylindricalImageCarouselProps {
  velocity: React.MutableRefObject<number>
}

export default function CylindricalImageCarousel({ velocity }: CylindricalImageCarouselProps) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRefs = useRef<THREE.Mesh[]>([])
  const targetScroll = useRef(0)
  const currentScroll = useRef(0)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const angle = i * ANGLE_STEP
      mesh.position.x = Math.sin(angle) * RADIUS
      mesh.position.z = Math.cos(angle) * RADIUS
      mesh.rotation.y = Math.PI + angle
    })
  }, [])

  useFrame(() => {
    if (!groupRef.current) return

    targetScroll.current += velocity.current * 0.005
    currentScroll.current += (targetScroll.current - currentScroll.current) * 0.05

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const targetY = Math.PI + i * ANGLE_STEP + currentScroll.current
      mesh.rotation.y = targetY
      mesh.position.x = Math.sin(mesh.rotation.y - Math.PI) * RADIUS
      mesh.position.z = Math.cos(mesh.rotation.y - Math.PI) * RADIUS
    })

    // Reset velocity decay
    velocity.current *= 0.95
  })

  useGSAP(() => {
    if (!isIdle) {
      // Reset all scales
      meshRefs.current.forEach((mesh) => {
        if (!mesh) return
        gsap.to(mesh.scale, { x: 1, y: 1, z: 1, duration: 0.4, ease: 'power2.out' })
      })
      return
    }

    // Find front-most image
    let frontIdx = 0
    let maxZ = -Infinity
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      if (mesh.position.z > maxZ) {
        maxZ = mesh.position.z
        frontIdx = i
      }
    })

    // Animate front image
    const frontMesh = meshRefs.current[frontIdx]
    if (frontMesh) {
      gsap.to(frontMesh.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.6, ease: 'power2.out' })
      gsap.to(frontMesh.position, { z: frontMesh.position.z + 0.8, duration: 0.6, ease: 'power2.out' })
    }

    // Push neighbors back
    const leftIdx = (frontIdx - 1 + IMAGE_COUNT) % IMAGE_COUNT
    const rightIdx = (frontIdx + 1) % IMAGE_COUNT
    ;[leftIdx, rightIdx].forEach((idx) => {
      const mesh = meshRefs.current[idx]
      if (mesh) {
        const angle = idx * ANGLE_STEP
        const baseZ = Math.cos(Math.PI + angle + currentScroll.current) * RADIUS
        gsap.to(mesh.position, { z: baseZ - 0.6, duration: 0.6, ease: 'power2.out' })
      }
    })
  }, { dependencies: [isIdle] })

  // Track idle state
  useEffect(() => {
    const checkIdle = () => {
      if (Math.abs(velocity.current) < 0.001) {
        if (!idleTimer.current) {
          idleTimer.current = setTimeout(() => setIsIdle(true), 150)
        }
      } else {
        if (idleTimer.current) {
          clearTimeout(idleTimer.current)
          idleTimer.current = null
        }
        setIsIdle(false)
      }
    }

    const interval = setInterval(checkIdle, 50)
    return () => {
      clearInterval(interval)
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [velocity])

  return (
    <group ref={groupRef}>
      {projectImages.map((img, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el
          }}
        >
          <planeGeometry args={[3, 3, 50, 50]} />
          <meshBasicMaterial
            color={img.color}
            side={THREE.DoubleSide}
            transparent
          />
        </mesh>
      ))}
    </group>
  )
}
