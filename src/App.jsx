import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'

const Collection = lazy(() => import('./pages/Collection'))
const Studio = lazy(() => import('./pages/Studio'))
const MyDesigns = lazy(() => import('./pages/MyDesigns'))

function PageFallback() {
  return (
    <div className="h-[60vh] flex items-center justify-center text-xs tracking-[0.3em] text-neutral-400">
      LOADING
    </div>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/studio/:id" element={<Studio />} />
          <Route path="/my-designs" element={<MyDesigns />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

function NotFound() {
  return (
    <main className="h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-xs tracking-[0.4em] text-neutral-500 mb-3">404</p>
      <h1 className="text-3xl font-light mb-6">Page not found.</h1>
      <a href="/" className="underline text-sm">Back to home</a>
    </main>
  )
}