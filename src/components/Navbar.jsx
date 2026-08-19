import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Motion', href: '/motion' },
    { label: 'About', href: '/about' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
  ]

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname, location.hash])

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
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-16">
        <Link to="/" className="text-3xl font-black tracking-tight sm:text-4xl">
          BS<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-10 text-sm font-semibold lg:flex">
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

        <Link to="/lets-talk" className="hidden items-center gap-3 rounded-full border border-accent/80 px-6 py-3 text-sm font-bold transition hover:bg-accent hover:text-black lg:inline-flex">
          Let&apos;s Talk
          <ArrowUpRight size={17} />
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
          aria-label="Open navigation"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={21} />
        </button>
      </nav>
      </header>

      <div className={`fixed inset-0 z-40 transition duration-300 lg:hidden ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!isMenuOpen}>
        <button type="button" className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)} />
        <div id="mobile-navigation" className={`absolute right-0 top-0 flex h-full w-[84vw] max-w-[320px] flex-col gap-7 border-l border-white/10 bg-[#050505]/95 p-6 pt-8 shadow-[0_20px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-black tracking-tight" onClick={() => setIsMenuOpen(false)}>
              BS<span className="text-accent">.</span>
            </Link>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-white/10" aria-label="Close navigation" onClick={() => setIsMenuOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isItemActive(item)
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={`rounded-2xl px-3 py-3 text-sm font-semibold transition ${active ? 'bg-accent/15 text-accent' : 'text-white/85 hover:bg-white/8 hover:text-accent'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              )
            })}
          </div>

          <Link to="/lets-talk" className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-4 py-3 text-sm font-semibold text-accent" onClick={() => setIsMenuOpen(false)}>
            Let&apos;s Talk
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </>
  )
}
