import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import * as THREE from 'three'
import gsap from 'gsap'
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
  Save,
} from 'lucide-react'
import Shoe from '../components/Shoe'
import PresetPanel from '../components/PresetPanel'
import MaterialPanel from '../components/MaterialPanel'
import ColorPanel from '../components/ColorPanel'
import SaveDialog from '../components/SaveDialog'
import Toast from '../components/Toast'
import useDesigns from '../hooks/useDesigns'
import { makeThumbnail } from '../utils/thumbnail'
import { sneakers, getSneaker } from '../data/sneakers'
import { PRESETS, findActivePreset } from '../data/presets'

const MIN_DIST = 3.5
const MAX_DIST = 10

// PNG export saha thumbnail walata canvas eka ekka connect karanawa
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

function StudioInner({ sneaker, design }) {
  const defaults = PRESETS.find((p) => p.key === sneaker.defaultPreset)
  const start = design ?? defaults

  const [colors, setColors] = useState(start.colors)
  const [material, setMaterial] = useState(start.material)
  const [autoRotate, setAutoRotate] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const { designs, addDesign, updateDesign } = useDesigns()

  const controlsRef = useRef(null)
  const viewerRef = useRef(null)
  const captureRef = useRef(null)
  const panelRef = useRef(null)

  // panel entrance animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(panelRef.current.children, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, panelRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onChange = () =>
      setIsFullscreen(document.fullscreenElement === viewerRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  // toast auto-hide
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(t)
  }, [toast])

  const notify = (message, ok = true) => setToast({ message, ok, at: Date.now() })

  const setColor = (key, value) => setColors((c) => ({ ...c, [key]: value }))

  const loadPreset = (preset) => {
    setColors(preset.colors)
    setMaterial(preset.material)
  }

  const resetColors = () => setColors(defaults.colors)
  const resetCamera = () => controlsRef.current?.reset()
  const resetAll = () => {
    setColors(defaults.colors)
    setMaterial(defaults.material)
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

  const captureThumb = async () => {
    const url = captureRef.current?.()
    return url ? makeThumbnail(url) : null
  }

  const saveNew = async (name) => {
    setDialogOpen(false)
    setSaving(true)
    const thumbnail = await captureThumb()
    const saved = addDesign({
      name,
      sneakerId: sneaker.id,
      colors,
      material,
      thumbnail,
    })
    setSaving(false)
    if (saved) notify(`"${name}" saved`)
    else notify('Could not save. Storage may be full, delete a few designs and try again.', false)
  }

  const saveUpdate = async () => {
    setSaving(true)
    const thumbnail = await captureThumb()
    const ok = updateDesign(design.id, { colors, material, thumbnail })
    setSaving(false)
    if (ok) notify(`"${design.name}" updated`)
    else notify('Could not update. Storage may be full.', false)
  }

  const activePreset = useMemo(
    () => findActivePreset(colors, material),
    [colors, material]
  )

  const defaultName = design
    ? `${design.name} copy`
    : `${sneaker.name} ${designs.length + 1}`

  return (
    <div className="flex flex-col md:flex-row md:h-[calc(100vh_-_var(--nav-h))]">
      {/* VIEWER */}
      <div ref={viewerRef} className="relative h-[55vh] md:h-auto md:flex-1 bg-[#f5f5f3]">
       <Canvas
  camera={{ position: [0, 1.5, 6.5], fov: 45 }}
  dpr={[1, 2]}
  gl={{ preserveDrawingBuffer: true }}
  style={{ touchAction: 'none' }}
>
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
        <Toast toast={toast} />

        {/* Model switcher */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex gap-1">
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
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto flex gap-1.5 sm:gap-2 justify-between sm:justify-start">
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
      <aside
        ref={panelRef}
        className="w-full md:w-80 p-6 border-t md:border-t-0 md:border-l border-neutral-200 md:overflow-y-auto"
      >
        <h1 className="text-2xl font-light">{sneaker.name}</h1>
        <p className="text-sm text-neutral-500 mb-8">{sneaker.desc}</p>

        <PresetPanel active={activePreset} onSelect={loadPreset} />
        <MaterialPanel value={material} onChange={setMaterial} />
        <ColorPanel colors={colors} onChange={setColor} onReset={resetColors} />

        <div className="mt-8 pt-6 border-t border-neutral-200 space-y-3">
          {design ? (
            <>
              <p className="text-xs text-neutral-500">Editing "{design.name}"</p>
              <button
                onClick={saveUpdate}
                disabled={saving}
                className="w-full flex items-center justify-center gap-2 px-3 py-3 text-sm bg-black text-white hover:bg-neutral-800 transition disabled:opacity-50"
              >
                <Save size={14} />
                {saving ? 'Saving...' : 'Update design'}
              </button>
              <button
                onClick={() => setDialogOpen(true)}
                disabled={saving}
                className="w-full px-3 py-3 text-sm border border-black hover:bg-black hover:text-white transition disabled:opacity-50"
              >
                Save as new
              </button>
            </>
          ) : (
            <button
              onClick={() => setDialogOpen(true)}
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 px-3 py-3 text-sm bg-black text-white hover:bg-neutral-800 transition disabled:opacity-50"
            >
              <Save size={14} />
              {saving ? 'Saving...' : 'Save design'}
            </button>
          )}

          <Link
            to="/my-designs"
            className="block text-center text-sm underline text-neutral-500 hover:text-black"
          >
            View my designs ({designs.length})
          </Link>

          <button
            onClick={resetAll}
            className="w-full flex items-center justify-center gap-2 px-3 py-3 text-sm border border-neutral-300 hover:border-black transition"
          >
            <RotateCcw size={14} />
            Reset everything
          </button>
        </div>
      </aside>

      {dialogOpen && (
        <SaveDialog
          defaultName={defaultName}
          onSave={saveNew}
          onCancel={() => setDialogOpen(false)}
        />
      )}
    </div>
  )
}

export default function Studio() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const { getDesign } = useDesigns()

  const sneaker = getSneaker(id) ?? sneakers[0]
  const designId = params.get('design')
  const found = designId ? getDesign(designId) : null
  const design = found && found.sneakerId === sneaker.id ? found : null

  // key nisa model / design wenas wenakota state eka reset wenawa
  return (
    <StudioInner
      key={`${sneaker.id}-${design?.id ?? 'new'}`}
      sneaker={sneaker}
      design={design}
    />
  )
}