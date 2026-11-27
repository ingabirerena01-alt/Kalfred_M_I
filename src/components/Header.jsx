import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data'
import { Logo } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-white/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          aria-label="Kalfred Multi-Investment home"
          className="flex h-[68px] w-[204px] items-center justify-center rounded-md bg-white px-3 shadow-sm"
        >
          <Logo className="h-full w-full text-2xl" />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-white/90 transition hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark md:inline-flex"
        >
          Request a quote
          <ArrowRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="rounded-full p-2 text-white md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="mx-5 mb-4 rounded-2xl bg-navy-deep/95 p-5 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-medium text-white/90 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white"
          >
            Request a quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  )
}
