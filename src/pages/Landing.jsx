import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import HeroShoe from '../components/HeroShoe'
import ShoePreview from '../components/ShoePreview'
import { sneakers } from '../data/sneakers'
import { PRESETS } from '../data/presets'

gsap.registerPlugin(ScrollTrigger)

const BUTTON =
  'inline-flex h-[67px] items-center gap-12 bg-ink px-8 text-[12px] font-medium tracking-[0.15em] text-white transition hover:bg-black'

const EYEBROW = 'text-[12px] tracking-[0.2em] text-muted'

// headline line reveal walata (descenders / italic overhang clip wenne naha)
const LINE_WRAP = 'block overflow-hidden px-[0.1em] -mx-[0.1em] pb-[0.15em] -mb-[0.15em]'

const PILLARS = [
  { no: '01', title: 'See every detail', text: 'Rotate, zoom and inspect your sneaker in real-time 3D.' },
  { no: '02', title: 'Choose your materials', text: 'Leather, mesh or suede, picked part by part.' },
  { no: '03', title: 'Make it yours', text: 'Mix colours, start from a preset and build a pair that is only yours.' },
]

export default function Landing() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero intro
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero="panel"]', { opacity: 0, duration: 1.2 }, 0)
        .from('[data-hero="visual"]', { opacity: 0, scale: 0.96, duration: 1.4 }, 0.2)
        .from('[data-hero="index"]', { opacity: 0, y: 20, duration: 1 }, 0.6)
        .from('[data-hero="eyebrow"]', { y: 20, opacity: 0, duration: 0.8 }, 0.1)
        .from('[data-hero="line"]', { yPercent: 135, duration: 1, stagger: 0.12 }, 0.35)
        .from('[data-hero="sub"]', { y: 20, opacity: 0, duration: 0.8 }, 0.9)
        .from('[data-hero="cta"]', { y: 20, opacity: 0, duration: 0.8 }, 1.05)
        .from('[data-hero="vertical"]', { opacity: 0, duration: 1 }, 1.2)

      // Hero visual parallax (panel eka thiyenawa, athule visual eka withari move wenawa)
      gsap.to('[data-hero="visual"]', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-section="hero"]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Generic scroll reveal
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      // Featured cards stagger
      gsap.from('[data-card]', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-cards]', start: 'top 80%' },
      })

      // Story line grow
      gsap.from('[data-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.4,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: '[data-line]', start: 'top 90%' },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      {/* HERO */}
      <section
        data-section="hero"
        className="relative grid bg-paper md:min-h-[calc(100vh_-_var(--nav-h))] md:grid-cols-[3fr_4fr]"
      >
        {/* left */}
        <div className="relative flex flex-col justify-center px-6 py-16 md:px-[clamp(2rem,6.75vw,8rem)] md:py-20">
          <p data-hero="eyebrow" className={`${EYEBROW} mb-7 md:mb-9`}>
            MADE FOR ONE — EDITION 2025
          </p>

          <h1 className="text-[clamp(3.25rem,7vw,8.4rem)] font-normal leading-[0.9] tracking-[-0.05em] text-ink">
            <span className={LINE_WRAP}>
              <span data-hero="line" className="block">Your Style.</span>
            </span>
            <span className={LINE_WRAP}>
              <span
                data-hero="line"
                className="block font-serif text-[1.07em] italic leading-[0.79]"
              >
                Your Sole.
              </span>
            </span>
          </h1>

          <p
            data-hero="sub"
            className="mt-10 max-w-[30rem] text-[18.5px] font-light leading-[33px] text-body md:mt-[52px]"
          >
            Create sneakers that reflect your individuality. Select every detail, from first stitch
            to final sole.
          </p>

          <div data-hero="cta" className="mt-9 md:mt-[34px]">
            <Link to="/studio" className={BUTTON}>
              START CUSTOMIZING <ArrowRight size={16} />
            </Link>
          </div>

          <span
            data-hero="vertical"
            className="absolute bottom-10 left-[34px] hidden rotate-180 text-[11px] tracking-[0.2em] text-faint [writing-mode:vertical-rl] md:block"
          >
            / MADE BY HAND
          </span>
        </div>

        {/* right panel */}
        <div data-hero="panel" className="relative min-h-[60vh] overflow-hidden md:min-h-0">
          <div aria-hidden className="hero-backdrop absolute inset-0" />
          <div data-hero="visual" className="absolute inset-0">
            <HeroShoe />
          </div>
          <span
            data-hero="index"
            className="pointer-events-none absolute right-8 top-8 font-serif text-[5.5rem] italic leading-none text-white/90 md:right-[4.4rem] md:top-[3.6rem] md:text-[clamp(5.5rem,6vw,7.2rem)]"
          >
            01
          </span>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" className="mx-auto max-w-6xl px-6 py-24 md:px-8">
        <div data-reveal className="mb-12">
          <p className={`${EYEBROW} mb-4`}>THE COLLECTION</p>
          <h2 className="text-4xl font-normal leading-[0.95] tracking-[-0.04em] md:text-6xl">
            Three silhouettes.{' '}
            <span className="font-serif text-[1.07em] italic">Endless ways.</span>
          </h2>
        </div>

        <div data-cards className="grid gap-8 md:grid-cols-3">
          {sneakers.map((s, i) => {
            const preset = PRESETS.find((p) => p.key === s.defaultPreset)
            return (
              <Link key={s.id} to={`/studio/${s.id}`} data-card className="group block">
                <div className="relative h-80 overflow-hidden" style={{ background: s.bg }}>
                  <div className="pointer-events-none absolute inset-0">
                    <ShoePreview sneaker={s} />
                  </div>
                  <span className="absolute left-5 top-5 text-[12px] tracking-[0.2em] text-muted">
                    0{i + 1}
                  </span>
                  <div className="absolute bottom-5 left-5 flex">
                    {['upper', 'sole', 'logo'].map((part) => (
                      <span
                        key={part}
                        className="-ml-2 h-6 w-6 rounded-full border border-white transition-transform duration-500 first:ml-0 group-hover:translate-x-1"
                        style={{ backgroundColor: preset.colors[part] }}
                      />
                    ))}
                  </div>
                  <ArrowRight
                    size={20}
                    className="absolute bottom-5 right-5 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </div>
                <h3 className="mt-5 text-xl tracking-[-0.02em]">{s.name}</h3>
                <p className="text-sm text-body">{s.desc}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 md:px-8">
          <div data-line className="mb-12 h-px bg-white/30" />
          <div className="grid gap-12 md:grid-cols-2">
            <div data-reveal>
              <p className="mb-4 text-[12px] tracking-[0.2em] text-faint">OUR STORY</p>
              <h2 className="text-4xl font-normal leading-[0.95] tracking-[-0.04em] md:text-5xl">
                A sneaker is personal.{' '}
                <span className="font-serif text-[1.07em] italic">So is the way it is made.</span>
              </h2>
            </div>
            <p data-reveal className="leading-relaxed text-white/60">
              SoleStudio is built around one idea: you should not choose a sneaker from a photo.
              Pick a silhouette, turn it in your hands, change the materials and colours part by
              part, and only then call it yours.
            </p>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.no} data-reveal>
                <p className="mb-3 text-[12px] tracking-[0.2em] text-faint">{p.no}</p>
                <h3 className="mb-2 text-xl tracking-[-0.02em]">{p.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center md:px-8">
        <h2
          data-reveal
          className="text-4xl font-normal leading-[0.95] tracking-[-0.04em] md:text-7xl"
        >
          Ready to design <span className="font-serif text-[1.07em] italic">yours?</span>
        </h2>
        <div data-reveal className="mt-10">
          <Link to="/studio" className={BUTTON}>
            START CUSTOMIZING <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex justify-between border-t border-line px-6 py-8 text-[12px] tracking-[0.1em] text-faint md:px-8">
        <span>© 2026 SoleStudio</span>
        {/* TODO: sneaker model credit (creator + license) methanata danna */}
        <span>Design your own sneaker.</span>
      </footer>
    </div>
  )
}