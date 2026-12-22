import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/collection', label: 'Collection' },
  { to: '/studio', label: 'Customize' },
  { to: '/my-designs', label: 'My Designs' },
]

const linkClass = ({ isActive }) =>
  `relative text-[13px] leading-none transition-colors md:text-[15px] ${
    isActive
      ? 'text-ink after:absolute after:inset-x-0 after:-bottom-2 after:h-px after:bg-ink'
      : 'text-muted hover:text-ink'
  }`

export default function Navbar() {
  return (
    <header className="border-b border-line bg-paper">
      <nav className="flex flex-col items-center gap-4 px-5 py-4 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-0 md:px-[clamp(1.25rem,4.3vw,5.25rem)] md:py-0 lg:h-[104px]">
        <Link
          to="/"
          className="text-[22px] leading-none tracking-[-0.02em] md:justify-self-start md:text-[24px]"
        >
          <span className="font-semibold">SOLE</span>
          <span className="font-light">STUDIO</span>
        </Link>

        <div className="flex items-center gap-[clamp(1.25rem,2.7vw,3.25rem)] md:mt-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <span className="hidden text-[11px] tracking-[0.18em] text-faint lg:block lg:justify-self-end">
          MADE TO ORDER
        </span>
      </nav>
    </header>
  )
}