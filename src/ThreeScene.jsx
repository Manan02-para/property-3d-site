import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber'
import { OrbitControls as OrbitControlsImpl } from 'three/examples/jsm/controls/OrbitControls'

extend({ OrbitControls: OrbitControlsImpl })

const hotspotData = [
  { id: 'living-room', position: [1.2, 0.7, 1.0], label: 'Living Room' },
  { id: 'kitchen', position: [-1.2, 0.6, 1.0], label: 'Modular Kitchen' },
  { id: 'balcony', position: [2.3, 0.85, 0.4], label: 'Cozy Balcony' },
  { id: 'penthouse', position: [-0.4, 1.8, 0.6], label: 'Luxury Penthouse' },
  { id: 'roof', position: [1.3, 1.35, -0.5], label: 'Sky Rooftop Garden' }
]

const targetCoords = {
  'living-room': [1.2, 0.7, 1.0],
  'kitchen': [-1.2, 0.6, 1.0],
  'balcony': [2.3, 0.85, 0.4],
  'penthouse': [-0.4, 1.8, 0.6],
  'roof': [1.3, 1.35, -0.5]
}

function OrbitControls({ selectedId, autoRotate }) {
  const { camera, gl } = useThree()
  const ref = useRef()

  useEffect(() => {
    const controls = ref.current
    if (!controls) return
    controls.update()
  }, [])

  useFrame(() => {
    if (ref.current) {
      // Smoothly interpolate (lerp) controls target towards the active hotspot
      const targetPos = targetCoords[selectedId] || [0, 0.75, 0]
      ref.current.target.x += (targetPos[0] - ref.current.target.x) * 0.08
      ref.current.target.y += (targetPos[1] - ref.current.target.y) * 0.08
      ref.current.target.z += (targetPos[2] - ref.current.target.z) * 0.08
      ref.current.update()
    }
  })

  return (
    <orbitControls
      ref={ref}
      args={[camera, gl.domElement]}
      enableDamping
      minDistance={2.5}
      maxDistance={12}
      autoRotate={autoRotate}
      autoRotateSpeed={1.0}
    />
  )
}

function Hotspot({ active, position, onClick }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    if (active) {
      const s = 1.3 + Math.sin(state.clock.getElapsedTime() * 8) * 0.2
      meshRef.current.scale.set(s, s, s)
    } else {
      const s = 1.0 + Math.sin(state.clock.getElapsedTime() * 3 + position[0]) * 0.08
      meshRef.current.scale.set(s, s, s)
    }
  })

  return (
    <mesh ref={meshRef} position={position} onClick={onClick}>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshStandardMaterial
        color={active ? '#fbbf24' : '#ff4757'}
        emissive={active ? '#fbbf24' : '#ff4757'}
        emissiveIntensity={active ? 1.5 : 0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

function Building({ selectedId, onSelect }) {
  return (
    <group>
      {/* Main Base Ground Yard (Clean Light Grey) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial color="#f3f4f6" roughness={0.9} />
      </mesh>

      {/* Main Building Block (Plain White) */}
      <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
        <boxGeometry args={[4.0, 1.5, 3.0]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Living Room - Large Front Glass Window (Subtle transparent) */}
      <mesh position={[1.0, 0.75, 1.51]}>
        <boxGeometry args={[1.6, 0.9, 0.02]} />
        <meshStandardMaterial
          color={selectedId === 'living-room' ? '#ffffff' : '#cbd5e1'}
          transparent
          opacity={selectedId === 'living-room' ? 0.6 : 0.3}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Modular Kitchen - Front Left Smart Window */}
      <mesh position={[-1.0, 0.75, 1.51]}>
        <boxGeometry args={[1.2, 0.7, 0.02]} />
        <meshStandardMaterial
          color="#e4e4e7"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Penthouse Block (Plain White) */}
      <mesh castShadow receiveShadow position={[-1.0, 2.0, 0]}>
        <boxGeometry args={[2.0, 1.0, 2.4]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      {/* Penthouse - Front Glass Window */}
      <mesh position={[-1.0, 2.0, 1.21]}>
        <boxGeometry args={[1.3, 0.5, 0.02]} />
        <meshStandardMaterial
          color={selectedId === 'penthouse' ? '#ffffff' : '#cbd5e1'}
          transparent
          opacity={selectedId === 'penthouse' ? 0.6 : 0.3}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Cozy Balcony - Protruding Deck Slab (Plain White) */}
      <mesh castShadow receiveShadow position={[2.3, 0.75, 0.4]}>
        <boxGeometry args={[0.8, 0.08, 1.4]} />
        <meshStandardMaterial
          color={selectedId === 'balcony' ? '#ffffff' : '#f4f4f5'}
          roughness={0.8}
        />
      </mesh>

      {/* Cozy Balcony - Glass Railing */}
      <mesh position={[2.7, 0.95, 0.4]}>
        <boxGeometry args={[0.02, 0.35, 1.4]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.3} roughness={0.1} />
      </mesh>
      <mesh position={[2.7, 1.13, 0.4]}>
        <boxGeometry args={[0.04, 0.02, 1.45]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </mesh>

      {/* Sky Rooftop Garden - Grass Turf slab (Plain White) */}
      <mesh position={[1.0, 1.51, 0]}>
        <boxGeometry args={[1.8, 0.02, 2.6]} />
        <meshStandardMaterial
          color={selectedId === 'roof' ? '#ffffff' : '#f4f4f5'}
          roughness={0.8}
        />
      </mesh>

      {/* Pergola / Trellis on Rooftop Garden */}
      <group position={[1.0, 1.5, 0]}>
        {/* Pillars */}
        <mesh position={[-0.8, 0.6, 1.1]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[0.7, 0.6, 1.1]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[-0.8, 0.6, -1.1]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[0.7, 0.6, -1.1]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>

        {/* Cross Beams */}
        <mesh position={[-0.05, 1.2, 1.1]}>
          <boxGeometry args={[1.6, 0.04, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[-0.05, 1.2, -1.1]}>
          <boxGeometry args={[1.6, 0.04, 0.05]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[-0.8, 1.22, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[2.2, 0.03, 0.04]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
        <mesh position={[0.7, 1.22, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[2.2, 0.03, 0.04]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
      </group>

      {/* Render Hotspots */}
      {hotspotData.map((hotspot) => (
        <Hotspot
          key={hotspot.id}
          position={hotspot.position}
          active={selectedId === hotspot.id}
          onClick={() => onSelect(hotspot.id)}
        />
      ))}
    </group>
  )
}

export default function ThreeScene({ selectedId, onSelect, autoRotate, setAutoRotate }) {
  return (
    <div className="canvas-shell">
      {/* Floating Auto-Rotate Button */}
      <button
        className="rotate-toggle-btn"
        onClick={() => setAutoRotate(!autoRotate)}
        title="Toggle 3D View Auto Rotation"
      >
        <span>{autoRotate ? '⏸' : '▶'}</span>
        <span>{autoRotate ? 'Pause Rotation' : 'Auto Rotate'}</span>
      </button>

      <Canvas shadows camera={{ position: [5.0, 3.2, 5.0], fov: 45 }}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[6, 12, 4]} intensity={1.2} castShadow />
        <Building selectedId={selectedId} onSelect={onSelect} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#f3f4f6" />
        </mesh>
        <OrbitControls selectedId={selectedId} autoRotate={autoRotate} />
      </Canvas>
    </div>
  )
}
