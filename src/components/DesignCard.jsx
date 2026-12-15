import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Pencil, Download, Trash2, Check, X } from 'lucide-react'
import { getSneaker } from '../data/sneakers'
import { MATERIALS } from '../data/materials'
import { downloadAsPng } from '../utils/thumbnail'

const SWATCH_PARTS = ['upper', 'sole', 'laces', 'heel', 'logo']

function IconButton({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="w-9 h-9 flex items-center justify-center border border-neutral-300 hover:border-black transition"
    >
      {children}
    </button>
  )
}

export default function DesignCard({ design, onRename, onDelete }) {
  const ref = useRef(null)
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(design.name)
  const [confirming, setConfirming] = useState(false)

  const sneaker = getSneaker(design.sneakerId)
  const materialLabel =
    MATERIALS.find((m) => m.key === design.material)?.label ?? design.material
  const date = new Date(design.updatedAt).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  const commitRename = () => {
    const n = name.trim()
    if (n && n !== design.name) onRename(design.id, n)
    else setName(design.name)
    setRenaming(false)
  }

  const cancelRename = () => {
    setName(design.name)
    setRenaming(false)
  }

  const handleDelete = () => {
    gsap.to(ref.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => onDelete(design.id),
    })
  }

  const handleDownload = () => {
    if (!design.thumbnail) return
    const safe = design.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
    downloadAsPng(design.thumbnail, `solestudio-${safe || 'design'}.png`)
  }

  return (
    <div ref={ref} data-anim className="border border-neutral-200 bg-white">
      <div className="h-64 bg-[#f5f5f3]">
        {design.thumbnail ? (
          <img
            src={design.thumbnail}
            alt={design.name}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
            No preview
          </div>
        )}
      </div>

      <div className="p-5">
        {renaming ? (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitRename()
                if (e.key === 'Escape') cancelRename()
              }}
              className="flex-1 min-w-0 px-2 py-1 border border-neutral-300 text-sm"
            />
            <IconButton label="Save name" onClick={commitRename}>
              <Check size={14} />
            </IconButton>
            <IconButton label="Cancel" onClick={cancelRename}>
              <X size={14} />
            </IconButton>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-light truncate">{design.name}</h3>
            <button
              onClick={() => setRenaming(true)}
              title="Rename"
              aria-label="Rename"
              className="text-neutral-400 hover:text-black transition shrink-0"
            >
              <Pencil size={14} />
            </button>
          </div>
        )}

        <p className="text-xs text-neutral-500 mt-1">
          {sneaker?.name ?? 'Sneaker'} · {materialLabel} · {date}
        </p>

        <div className="flex mt-4">
          {SWATCH_PARTS.map((part) => (
            <span
              key={part}
              className="w-5 h-5 rounded-full border border-neutral-300 -ml-1.5 first:ml-0"
              style={{ backgroundColor: design.colors[part] }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 mt-5">
          {confirming ? (
            <>
              <span className="text-sm mr-auto">Delete this design?</span>
              <button
                onClick={handleDelete}
                className="px-3 py-2 text-xs bg-red-700 text-white"
              >
                YES, DELETE
              </button>
              <button
                onClick={() => setConfirming(false)}
                className="px-3 py-2 text-xs border border-neutral-300"
              >
                CANCEL
              </button>
            </>
          ) : (
            <>
              <Link
                to={`/studio/${design.sneakerId}?design=${design.id}`}
                className="flex-1 text-center px-3 py-2 text-xs tracking-[0.2em] bg-black text-white hover:bg-neutral-800 transition"
              >
                EDIT
              </Link>
              <IconButton label="Download PNG" onClick={handleDownload}>
                <Download size={14} />
              </IconButton>
              <IconButton label="Delete" onClick={() => setConfirming(true)}>
                <Trash2 size={14} />
              </IconButton>
            </>
          )}
        </div>
      </div>
    </div>
  )
}