import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import ShoePreview from '../components/ShoePreview'
import { sneakers } from '../data/sneakers'
import { PRESETS } from '../data/presets'

export default function Collection() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-head]', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })
      gsap.from('[data-card]', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.3,
        ease: 'power3.out',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={root} className="max-w-6xl mx-auto px-8 py-16">
      <p data-head className="text-xs tracking-[0.4em] text-neutral-500 mb-3">
        THE COLLECTION
      </p>
      <h1 data-head className="text-3xl md:text-4xl font-light tracking-tight">
        Choose your silhouette.
      </h1>
      <p data-head className="mt-3 text-neutral-500 max-w-lg">
        Pick a starting point, then open the studio to change every material and colour.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {sneakers.map((s, i) => {
          const preset = PRESETS.find((p) => p.key === s.defaultPreset)
          return (
            <Link key={s.id} to={`/studio/${s.id}`} data-card className="group block">
              <div className="relative h-80 overflow-hidden" style={{ background: s.bg }}>
                <div className="absolute inset-0 pointer-events-none">
                  <ShoePreview sneaker={s} />
                </div>
                <span className="absolute top-5 left-5 text-xs tracking-[0.3em] text-neutral-500">
                  0{i + 1}
                </span>
                <span className="absolute top-5 right-5 text-[10px] tracking-[0.25em] text-neutral-500">
                  {s.tag}
                </span>
                <div className="absolute bottom-5 left-5 flex">
                  {['upper', 'sole', 'logo'].map((part) => (
                    <span
                      key={part}
                      className="w-5 h-5 rounded-full border border-white -ml-1.5 first:ml-0"
                      style={{ backgroundColor: preset.colors[part] }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-light">{s.name}</h2>
                  <p className="text-sm text-neutral-500">{s.desc}</p>
                </div>
                <span className="flex items-center gap-2 text-xs tracking-[0.2em] md:opacity-0 md:group-hover:opacity-100 transition">
                  CUSTOMIZE <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}