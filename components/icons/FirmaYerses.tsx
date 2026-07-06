export function FirmaYerses({ className = "", isDarkMode }: { className?: string; isDarkMode: boolean }) {
  return (
    <div className={`text-center ${className}`}>
      <p
        className={`text-lg sm:text-xl ${isDarkMode ? "text-rose-300" : "text-rose-600"} -rotate-2`}
        style={{
          fontFamily: "'Brush Script MT', 'Dancing Script', cursive",
          textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
        }}
      >
        Yerses Malagon
      </p>
    </div>
  )
}
