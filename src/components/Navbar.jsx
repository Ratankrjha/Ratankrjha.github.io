import { useEffect, useState } from 'react'
import { nav } from '../data/portfolio.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display font-bold">RATAN JHA</a>
        <button type="button" className="-mr-3 min-h-11 px-3 text-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col border-b border-line bg-bg px-5 py-2 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}>
          {nav.map((item) => {
            const id = item.toLowerCase()
            return (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}
                  className={`block border-b-2 py-2 text-sm transition-colors hover:text-ink ${active === id ? 'border-accent text-ink' : 'border-transparent text-muted'}`}>
                  {item}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
