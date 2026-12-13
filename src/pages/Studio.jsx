import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, Loader } from '@react-three/drei'
import {
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize,
  Minimize,
  Download,
} from 'lucide-react'
import Shoe from '../components/Shoe'
import PresetPanel from '../components/PresetPanel'
import MaterialPanel from '../components/MaterialPanel'
import ColorPanel from '../components/ColorPanel'
import { sneakers, getSneaker } from '../data/sneakers'
import { PRESETS, findActivePreset } from '../data/presets'

const MIN_DIST = 3.5
const MAX_DIST = 10

// PNG export walata canvas eka ekka connect karanawa
function CaptureBridge({ captureRef }) {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    captureRef.current = () => {
      gl.render(scene, camera)
      return gl.domElement.toDataURL('image/png')
    }
  }, [gl, scene, camera, captureRef])
  return null
}

function ToolButton({ label, onClick, active, children }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`w-10 h-10 flex items-center justify-center bg-white border transition ${
        active ? 'border-black' : 'border-neutral-300 hover:border-black'
      }`}
    >
      {children}
    </button>
  )
}

function StudioInner({ sneaker }) {
  const initial = PRESETS.find((p) => p.key === sneaker.defaultPreset)

  const [colors, setColors] = useState(initial.colors)
  const [material, setMaterial] = useState(initial.material)
  const [autoRotate, setAutoRotate] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const controlsRef = useRef(null)
  const viewerRef = useRef(null)
  const captureRef = useRef(null)

  useEffect(() => {
    const onChange = () =>
      setIsFullscreen(document.fullscreenElement === viewerRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const setColor = (key, value) => setColors((c) => ({ ...c, [key]: value }))

  const loadPreset = (preset) => {
    setColors(preset.colors)
    setMaterial(preset.material)
  }

  const resetColors = () => setColors(initial.colors)
  const resetCamera = () => controlsRef.current?.reset()
  const resetAll = () => {
    setColors(initial.colors)
    setMaterial(initial.material)
    resetCamera()
  }

  const zoomBy = (factor) => {
    const c = controlsRef.current
    if (!c) return
    const cam = c.object
    const offset = cam.position.clone().sub(c.target)
    const dist = THREE.MathUtils.clamp(offset.length() * factor, MIN_DIST, MAX_DIST)
    offset.setLength(dist)
    cam.position.copy(c.target).add(offset)
    c.update()
  }

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else viewerRef.current?.requestFullscreen?.()
  }

  const downloadPng = () => {
    const url = captureRef.current?.()
    if (!url) return
    const a = document.createElement('a')
    a.href = url
    a.download = `solestudio-${sneaker.id}.png`
    a.click()
  }

  const activePreset = useMemo(
    () => findActivePreset(colors, material),
    [colors, material]
  )

  return (
    <div className="flex flex-col md:flex-row md:h-[calc(100vh-64px)]">
      {/* VIEWER */}
      <div ref={viewerRef} className="relative h-[55vh] md:h-auto md:flex-1 bg-[#f5f5f3]">
        <Canvas camera={{ position: [0, 1.5, 6.5], fov: 45 }}>
          <color attach="background" args={['#f5f5f3']} />
          <Suspense fallback={null}>
            <Environment preset="studio" />
            <Shoe
              modelPath={sneaker.modelPath}
              colors={colors}
              material={material}
              stretch={sneaker.stretch}
            />
          </Suspense>
          <OrbitControls
            ref={controlsRef}
            makeDefault
            target={[0, 0, 0]}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            zoomSpeed={0.8}
            rotateSpeed={0.8}
            minDistance={MIN_DIST}
            maxDistance={MAX_DIST}
            autoRotate={autoRotate}
            autoRotateSpeed={1.5}
          />
          <CaptureBridge captureRef={captureRef} />
        </Canvas>
        <Loader />

        {/* Model switcher */}
        <div className="absolute top-4 left-4 flex gap-1">
          {sneakers.map((s) => (
            <Link
              key={s.id}
              to={`/studio/${s.id}`}
              className={`px-3 py-2 text-xs tracking-wider border transition ${
                s.id === sneaker.id
                  ? 'bg-black text-white border-black'
                  : 'bg-white border-neutral-300 hover:border-black'
              }`}
            >
              {s.name.replace('Sole ', '').toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Toolbar */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <ToolButton
            label={autoRotate ? 'Pause auto-rotate' : 'Start auto-rotate'}
            onClick={() => setAutoRotate((v) => !v)}
            active={autoRotate}
          >
            {autoRotate ? <Pause size={16} /> : <Play size={16} />}
          </ToolButton>
          <ToolButton label="Zoom in" onClick={() => zoomBy(0.8)}>
            <ZoomIn size={16} />
          </ToolButton>
          <ToolButton label="Zoom out" onClick={() => zoomBy(1.25)}>
            <ZoomOut size={16} />
          </ToolButton>
          <ToolButton label="Reset camera" onClick={resetCamera}>
            <RotateCcw size={16} />
          </ToolButton>
          <ToolButton
            label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
          </ToolButton>
          <ToolButton label="Download PNG" onClick={downloadPng}>
            <Download size={16} />
          </ToolButton>
        </div>

        <p className="hidden md:block absolute bottom-6 right-6 text-xs text-neutral-400 tracking-wider">
          DRAG TO ROTATE · SCROLL TO ZOOM
        </p>
      </div>

      {/* PANEL */}
      <aside className="w-full md:w-80 p-6 border-t md:border-t-0 md:border-l border-neutral-200 md:overflow-y-auto">
        <h1 className="text-2xl font-light">{sneaker.name}</h1>
        <p className="text-sm text-neutral-500 mb-8">{sneaker.desc}</p>

        <PresetPanel active={activePreset} onSelect={loadPreset} />
        <MaterialPanel value={material} onChange={setMaterial} />
        <ColorPanel colors={colors} onChange={setColor} onReset={resetColors} />

        <div className="mt-8 pt-6 border-t border-neutral-200">
          <button
            onClick={resetAll}
            className="w-full flex items-center justify-center gap-2 px-3 py-3 text-sm border border-black hover:bg-black hover:text-white transition"
          >
            <RotateCcw size={14} />
            Reset everything
          </button>
        </div>
      </aside>
    </div>
  )
}

export default function Studio() {
  const { id } = useParams()
  const sneaker = getSneaker(id) ?? sneakers[0]
  // key nisa model wenas wenakota state eka reset wenawa
  return <StudioInner key={sneaker.id} sneaker={sneaker} />
}