import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import Shoe from './Shoe'
import { PRESETS } from '../data/presets'

export default function ShoePreview({ sneaker }) {
  const preset = PRESETS.find((p) => p.key === sneaker.defaultPreset)
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '100px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className="w-full h-full">
      {visible && (
        <Canvas
          camera={{ position: [0, 1.2, 6], fov: 40 }}
          dpr={[1, 1.5]}
          gl={{ powerPreference: 'low-power' }}
        >
          <Suspense fallback={null}>
            <Environment preset="studio" />
            <Shoe
              modelPath={sneaker.modelPath}
              colors={preset.colors}
              material={preset.material}
              stretch={sneaker.stretch}
            />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={2}
          />
        </Canvas>
      )}
    </div>
  )
}