import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  isActive
    ? 'border-b border-black pb-1'
    : 'text-neutral-500 hover:text-black transition'

export default function Navbar() {
  return (
    <nav className="h-16 flex items-center justify-between px-8 border-b border-neutral-200 bg-white">
      <Link to="/" className="text-xl font-light tracking-[0.3em]">SOLESTUDIO</Link>
      <div className="flex gap-6 text-sm">
        <NavLink to="/collection" className={linkClass}>Collection</NavLink>
        <NavLink to="/studio" className={linkClass}>Studio</NavLink>
        <NavLink to="/my-designs" className={linkClass}>My Designs</NavLink>
      </div>
    </nav>
  )
}