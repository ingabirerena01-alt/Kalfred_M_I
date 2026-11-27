import { Logo } from './ui'

export default function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-6 border-t border-ink/10 py-10 sm:flex-row sm:justify-between">
          <div className="flex h-14 w-24 items-center justify-center rounded bg-white p-1 shadow-sm">
            <Logo className="h-full w-full text-xl" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-ink/60">Driven by trust</p>
          <p className="text-sm text-ink/55">© {new Date().getFullYear()} Kalfred Multi-Investment Ltd.</p>
        </div>
      </div>
    </footer>
  )
}
