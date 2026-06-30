import React, { useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

const dissolveVertexShader = `
  uniform float uProgress;
  uniform float uTime;
  varying vec2 vUv;

  // Simplex noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float noise = snoise(vec3(pos.xy * 2.0, uTime * 0.5));
    float dissolveAmount = uProgress * (1.0 + noise * 0.5);

    pos.x += noise * uProgress * 2.0;
    pos.y -= uProgress * 3.0;
    pos.z += noise * uProgress;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const dissolveFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uProgress;

  void main() {
    vec4 texColor = texture2D(uTexture, vUv);
    float alpha = texColor.a * (1.0 - uProgress);
    gl_FragColor = vec4(texColor.rgb, alpha);
  }
`

const baseVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const baseFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;

  float snoise(vec2 v) {
    return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float noise = snoise(uv * 3.0 + uTime * 0.1) * 0.02;
    vec2 distortedUv = uv + noise;
    vec3 color = vec3(0.96, 0.96, 0.96);
    float subtle = snoise(distortedUv * 10.0) * 0.03;
    color -= subtle;
    gl_FragColor = vec4(color, 1.0);
  }
`

function DistortionPlane({ formHtml }: { formHtml: React.ReactNode }) {
  const baseMeshRef = useRef<THREE.Mesh>(null)
  const textMeshRef = useRef<THREE.Mesh>(null)
  const progressRef = useRef(0)
  const domRef = useRef<HTMLDivElement>(null)
  const captureRef = useRef<HTMLDivElement>(null)

  const baseMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: baseVertexShader,
        fragmentShader: baseFragmentShader,
        uniforms: {
          uTime: { value: 0 },
        },
      }),
    []
  )

  const dissolveMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dissolveVertexShader,
        fragmentShader: dissolveFragmentShader,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uTexture: { value: null },
        },
        transparent: true,
      }),
    []
  )

  useEffect(() => {
    const capture = async () => {
      if (!captureRef.current) return
      try {
        const { default: html2canvas } = await import('html2canvas')
        const canvas = await html2canvas(captureRef.current, {
          backgroundColor: '#f4f4f4',
          scale: 2,
          logging: false,
        })
        const tex = new THREE.CanvasTexture(canvas)
        tex.needsUpdate = true
        dissolveMaterial.uniforms.uTexture.value = tex
      } catch (e) {
        console.warn('html2canvas failed:', e)
      }
    }

    const interval = setInterval(capture, 500)
    capture()
    return () => clearInterval(interval)
  }, [dissolveMaterial])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    baseMaterial.uniforms.uTime.value = t
    dissolveMaterial.uniforms.uTime.value = t
    dissolveMaterial.uniforms.uProgress.value = progressRef.current
  })

  const handleSend = () => {
    gsap.to(progressRef, {
      current: 1,
      duration: 1.5,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.to(progressRef, {
          current: 0,
          duration: 1,
          ease: 'power2.out',
          delay: 0.5,
        })
      },
    })
  }

  return (
    <>
      <mesh ref={baseMeshRef} material={baseMaterial} position={[0, 0, -0.1]}>
        <planeGeometry args={[10, 10, 50, 50]} />
      </mesh>

      <mesh ref={textMeshRef} material={dissolveMaterial}>
        <planeGeometry args={[8, 8]} />
      </mesh>

      <Html position={[-4, 3.5, 0]} style={{ pointerEvents: 'none' }}>
        <div ref={captureRef} style={{ width: '800px', opacity: 0, position: 'absolute', pointerEvents: 'none' }}>
          {formHtml}
        </div>
      </Html>

      <Html position={[-3.8, 3.2, 0.1]} style={{ pointerEvents: 'auto' }}>
        <div ref={domRef} style={{ width: '760px' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", color: '#000', padding: '20px' }}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666', marginBottom: '8px' }}>Name</label>
              <input type="text" placeholder="Your name" style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '1px solid #ccc', background: 'transparent', fontSize: '16px', outline: 'none', fontFamily: "'Inter', sans-serif" }} />
            </div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666', marginBottom: '8px' }}>Email</label>
              <input type="email" placeholder="your@email.com" style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '1px solid #ccc', background: 'transparent', fontSize: '16px', outline: 'none', fontFamily: "'Inter', sans-serif" }} />
            </div>
            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666', marginBottom: '8px' }}>Message</label>
              <textarea placeholder="Tell me about your project..." rows={4} style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '1px solid #ccc', background: 'transparent', fontSize: '16px', outline: 'none', resize: 'none', fontFamily: "'Inter', sans-serif" }} />
            </div>
            <button
              onClick={handleSend}
              style={{
                backgroundColor: '#ff2d8f',
                color: '#fff',
                padding: '14px 32px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif",
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e01a7a')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ff2d8f')}
            >
              Send Message
            </button>
          </div>
        </div>
      </Html>
    </>
  )
}

export default function DistortionForm() {
  return (
    <div style={{ width: '100%', height: '500px' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <DistortionPlane formHtml={null} />
      </Canvas>
    </div>
  )
}
