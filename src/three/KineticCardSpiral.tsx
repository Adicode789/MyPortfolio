import { useRef, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

const CARD_COUNT = 60
const RADIUS = 6
const VERTICAL_SPACING = 0.5
const ANGLE_STEP = 0.2

const spiralVertexShader = `
  uniform float uScrollSpeed;
  uniform float uCurveStrength;
  uniform float uCurveFrequency;
  varying vec2 vUv;
  #define PI 3.141592653

  void main() {
    vec3 pos = position;
    vec3 worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;

    float xDisplacement = uCurveStrength * cos(worldPosition.y * uCurveFrequency);
    pos.x += xDisplacement;

    float yDisplacement = uCurveStrength * sin(worldPosition.y * uCurveFrequency);
    pos.y += yDisplacement;

    float yProgress = clamp((worldPosition.y + 15.0) / 30.0, 0.0, 1.0);
    float rotationAngle = uScrollSpeed * yProgress * PI;
    mat2 rotationMatrix = mat2(cos(rotationAngle), -sin(rotationAngle), sin(rotationAngle), cos(rotationAngle));
    pos.xz = rotationMatrix * pos.xz;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = uv;
  }
`

const spiralFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uScrollSpeed;

  float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  }

  void main() {
    vec2 center = vUv - 0.5;
    float dist = length(center);
    float angle = atan(center.y, center.x);

    float flash = sin(dist * 20.0 - uScrollSpeed * 2.0) * 0.5 + 0.5;
    float antiFlash = sin(dist * 15.0 + uScrollSpeed * 1.5) * 0.5 + 0.5;
    float combinedFlash = mix(flash, antiFlash, 0.3);
    float finalFlash = smoothstep(0.4, 0.6, combinedFlash);

    finalFlash *= (1.0 - smoothstep(0.3, 0.5, dist));
    finalFlash *= (sin(angle * 3.0 + uScrollSpeed) * 0.5 + 0.5);

    vec3 flashColor = vec3(1.0, 0.18, 0.56);
    vec3 finalColor = mix(uColor, flashColor, finalFlash * abs(uScrollSpeed) * 0.5);

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`

interface KineticCardSpiralProps {
  scrollProgress: React.MutableRefObject<number>
  scrollVelocity: React.MutableRefObject<number>
}

export default function KineticCardSpiral({ scrollProgress, scrollVelocity }: KineticCardSpiralProps) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRefs = useRef<THREE.Mesh[]>([])
  const uniformsRef = useRef<
    { uColor: THREE.Color; uScrollSpeed: number; uOpacity: number; uCurveStrength: number; uCurveFrequency: number }[]
  >([])

  const boxGeo = useMemo(() => new THREE.BoxGeometry(1.6, 2.4, 0.05), [])

  const materials = useMemo(() => {
    const mats: THREE.ShaderMaterial[] = []
    for (let i = 0; i < CARD_COUNT; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: spiralVertexShader,
        fragmentShader: spiralFragmentShader,
        uniforms: {
          uColor: { value: new THREE.Color('#1a1a1a') },
          uScrollSpeed: { value: 0 },
          uOpacity: { value: 1 },
          uCurveStrength: { value: 0 },
          uCurveFrequency: { value: 0 },
        },
        transparent: true,
      })
      mats.push(mat)
      uniformsRef.current.push({
        uColor: new THREE.Color('#1a1a1a'),
        uScrollSpeed: 0,
        uOpacity: 1,
        uCurveStrength: 0,
        uCurveFrequency: 0,
      })
    }
    return mats
  }, [])

  useEffect(() => {
    if (!groupRef.current) return

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const isSecondHelix = i >= CARD_COUNT / 2
      const idx = isSecondHelix ? i - CARD_COUNT / 2 : i
      const angle = idx * ANGLE_STEP + (isSecondHelix ? Math.PI : 0)
      const y = idx * VERTICAL_SPACING - 15

      mesh.position.x = Math.cos(angle) * RADIUS
      mesh.position.z = Math.sin(angle) * RADIUS
      mesh.position.y = y
      mesh.rotation.y = -angle + Math.PI / 2

      mesh.scale.set(0, 0, 0)
    })

    // Entrance animation
    gsap.to(
      meshRefs.current.map((m) => m?.scale),
      {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        stagger: 0.02,
      }
    )
  }, [])

  useFrame(() => {
    if (!groupRef.current) return

    // Camera Z position based on scroll
    const targetZ = 30 + scrollProgress.current * 70
    groupRef.current.position.z = -targetZ + 50

    // Update shader uniforms from velocity
    const velocity = scrollVelocity.current
    materials.forEach((mat) => {
      mat.uniforms.uScrollSpeed.value = velocity * 0.3
    })
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: CARD_COUNT }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el
          }}
          geometry={boxGeo}
          material={materials[i]}
        />
      ))}
    </group>
  )
}
