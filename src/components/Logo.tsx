import { useId } from 'react'

export function Monogram({ size = 32 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--violet)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      <path d="M10 18 L22 46 L30 28" fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 18 L42 46 L34 28" fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="29.5" y="44" width="5" height="7" rx="1" fill="var(--fg)" className="cursor-blink" />
    </svg>
  )
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Monogram size={size} />
      <span className="font-bold tracking-tight text-[1.05rem]">
        VSV <span className="font-mono font-medium text-muted">CODE</span>
      </span>
    </span>
  )
}
