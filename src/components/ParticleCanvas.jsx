import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Particles({ count = 200, mode = 'stars', direction = 'down' }) {
  const mesh = useRef()
  const reducedMotion = useReducedMotion()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    return positions
  }, [count])

  const color = useMemo(() => {
    switch (mode) {
      case 'stars': return '#ffffff'
      case 'fireflies': return '#f39c12'
      case 'petals': return '#ffb6c1'
      case 'hearts': return '#e94560'
      default: return '#ffffff'
    }
  }, [mode])

  useFrame((_, delta) => {
    if (reducedMotion || !mesh.current) return
    const positions = mesh.current.geometry.attributes.position.array
    const speed = direction === 'up' ? 0.3 : -0.3
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += speed * delta
      if (direction === 'down' && positions[i * 3 + 1] < -5) positions[i * 3 + 1] = 5
      if (direction === 'up' && positions[i * 3 + 1] > 5) positions[i * 3 + 1] = -5
      positions[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.002
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={particles} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={mode === 'stars' ? 0.03 : 0.05} color={color} transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

export function ParticleCanvas({ mode = 'stars', direction = 'down', count = 200 }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
  }

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
        <Particles count={count} mode={mode} direction={direction} />
      </Canvas>
    </div>
  )
}
