import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

export default function Toast({ toast }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (!toast || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    )
    return () => tween.kill()
  }, [toast])

  if (!toast) return null

  return (
    <div className="absolute inset-x-0 top-16 z-10 flex justify-center pointer-events-none">
      <div
        ref={ref}
        className={`pointer-events-auto flex items-center gap-4 px-4 py-3 text-sm text-white ${
          toast.ok ? 'bg-black' : 'bg-red-700'
        }`}
      >
        <span>{toast.message}</span>
        {toast.ok && (
          <Link to="/my-designs" className="underline text-xs tracking-wider">
            VIEW
          </Link>
        )}
      </div>
    </div>
  )
}
