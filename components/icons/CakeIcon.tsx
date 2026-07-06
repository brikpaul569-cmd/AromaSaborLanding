import type { ReactNode } from "react"

export function CakeIcon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="w-12 h-8 sm:w-14 sm:h-10 bg-gradient-to-b from-rose-200 to-rose-300 rounded-b-full shadow-lg" />
      <div className="absolute top-2 left-0.5 sm:top-3 sm:left-1 w-10 h-6 sm:w-12 sm:h-8 bg-gradient-to-b from-pink-100 to-pink-200 rounded-full shadow-md" />
      <div className="absolute top-0.5 left-1 sm:top-1 sm:left-2 w-8 h-5 sm:w-10 sm:h-6 bg-gradient-to-b from-rose-50 to-rose-100 rounded-full shadow-sm" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full" />
      <div className="absolute -top-0.5 sm:-top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-400 rounded-full shadow-sm" />
      <div className="absolute inset-0 flex items-center justify-center text-rose-700 z-10">{children}</div>
    </div>
  )
}
