import { useState } from 'react'

/** Small orange label with a leading rule, used above section headings. */
export function Eyebrow({ children, center = false, light = false, className = '' }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand ${
        center ? 'justify-center' : ''
      } ${className}`}
    >
      <span className={`h-px w-10 ${light ? 'bg-white/40' : 'bg-brand'}`} />
      {children}
    </p>
  )
}

/**
 * Company logo. Drop your logo file at /public/logo.png.
 * Falls back to a simple wordmark if the file is missing.
 */
export function Logo({ className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className={`flex items-center justify-center gap-1 font-extrabold ${className}`}>
        <span className="text-brand">K</span>
        <span className="text-navy">M</span>
      </span>
    )
  }

  return (
    <img
      src="/logo.png"
      alt="Kalfred Multi-Investment Ltd"
      className={`object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
