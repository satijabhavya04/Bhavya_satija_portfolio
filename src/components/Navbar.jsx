import { ArrowUpRight, Menu } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data.js'

export default function Navbar() {
  const location = useLocation()

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Motion', href: '/motion' },
    { label: 'About', href: '/about' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
  ]

  const isItemActive = (item) => {
    if (item.href.startsWith('/#')) {
      return location.pathname === '/' && location.hash === `#${item.href.split('#')[1]}`
    }

    if (item.href === '/') {
      return location.pathname === '/' && !location.hash
    }

    return location.pathname === item.href
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-16">
        <Link to="/" className="text-3xl font-black tracking-tight sm:text-4xl">
          BS<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-10 text-sm font-semibold md:flex">
          {navItems.map((item) => {
            const active = isItemActive(item)
            const baseClasses = 'relative transition hover:text-accent'
            const activeClasses = 'text-accent after:absolute after:left-1/2 after:bottom-[-6px] after:h-[2px] after:w-6 after:-translate-x-1/2 after:rounded-full after:bg-accent after:content-[\'\']'

            if (item.href.startsWith('/') && !item.href.startsWith('/#')) {
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={`${baseClasses} ${active ? activeClasses : 'text-white'}`}
                >
                  {item.label}
                </NavLink>
              )
            }

            return (
              <a
                key={item.label}
                href={item.href}
                className={`${baseClasses} ${active ? activeClasses : 'text-white'}`}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        <Link to="/lets-talk" className="hidden items-center gap-3 rounded-full border border-accent/80 px-6 py-3 text-sm font-bold transition hover:bg-accent hover:text-black md:inline-flex">
          Let&apos;s Talk
          <ArrowUpRight size={17} />
        </Link>

        <button className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden" aria-label="Open navigation">
          <Menu size={21} />
        </button>
      </nav>
    </header>
  )
}
