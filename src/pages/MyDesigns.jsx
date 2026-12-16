import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import DesignCard from '../components/DesignCard'
import useDesigns from '../hooks/useDesigns'

export default function MyDesigns() {
  const root = useRef(null)
  const { designs, renameDesign, removeDesign } = useDesigns()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-anim]', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={root} className="max-w-6xl mx-auto px-8 py-16">
      <div data-anim className="mb-12">
        <p className="text-xs tracking-[0.4em] text-neutral-500 mb-3">MY DESIGNS</p>
        <h1 className="text-3xl md:text-4xl font-light tracking-tight">
          Your saved sneakers.
        </h1>
        <p className="mt-3 text-neutral-500">
          {designs.length === 0
            ? 'Nothing saved yet.'
            : `${designs.length} design${designs.length > 1 ? 's' : ''} saved in this browser.`}
        </p>
      </div>

      {designs.length === 0 ? (
        <div data-anim className="border border-dashed border-neutral-300 py-20 text-center">
          <p className="text-neutral-500 mb-6">
            Open the studio, customize a pair and press Save design.
          </p>
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white text-xs tracking-[0.25em] hover:bg-neutral-800 transition"
          >
            START DESIGNING <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {designs.map((d) => (
            <DesignCard
              key={d.id}
              design={d}
              onRename={renameDesign}
              onDelete={removeDesign}
            />
          ))}
        </div>
      )}
    </main>
  )
}