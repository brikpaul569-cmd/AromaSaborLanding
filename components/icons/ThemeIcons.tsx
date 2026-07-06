export function CupcakeIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" className={className}>
      <path d="M12 25 L28 25 L26 35 L14 35 Z" fill="currentColor" />
      <ellipse cx="20" cy="20" rx="12" ry="8" fill="currentColor" />
      <circle cx="20" cy="16" r="2" fill="currentColor" opacity="0.8" />
      <circle cx="16" cy="18" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="24" cy="18" r="1" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

export function CroissantIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" className={className}>
      <path d="M8 20 Q15 8, 25 15 Q35 22, 32 28" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="18" r="2" fill="currentColor" />
      <circle cx="18" cy="14" r="1.5" fill="currentColor" />
      <circle cx="24" cy="18" r="1.5" fill="currentColor" />
      <circle cx="28" cy="24" r="1" fill="currentColor" />
    </svg>
  )
}
