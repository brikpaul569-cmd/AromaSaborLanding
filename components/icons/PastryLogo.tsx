export function PastryLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg width="32" height="32" viewBox="0 0 40 40" className="sm:w-10 sm:h-10 drop-shadow-sm">
        <ellipse cx="20" cy="35" rx="18" ry="3" fill="url(#g1)" />
        <ellipse cx="20" cy="32" rx="16" ry="4" fill="url(#g2)" />
        <ellipse cx="20" cy="25" rx="14" ry="3.5" fill="url(#g3)" />
        <ellipse cx="20" cy="18" rx="12" ry="3" fill="url(#g4)" />
        <circle cx="20" cy="15" r="2" fill="url(#g5)" />
        <circle cx="20" cy="13" r="1" fill="#ef4444" />
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fdf2f8" /><stop offset="100%" stopColor="#fce7f3" />
          </linearGradient>
          <linearGradient id="g2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fce7f3" /><stop offset="100%" stopColor="#fbcfe8" />
          </linearGradient>
          <linearGradient id="g3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbcfe8" /><stop offset="100%" stopColor="#f9a8d4" />
          </linearGradient>
          <linearGradient id="g4" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f9a8d4" /><stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id="g5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" /><stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
