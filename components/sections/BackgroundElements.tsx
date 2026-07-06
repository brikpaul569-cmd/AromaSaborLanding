export default function BackgroundElements({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <>
      {/* Marca de agua de fondo con elementos de pastelería - MÁS CLARAS */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Tortas */}
        <div
          className={`absolute top-16 left-4 sm:top-20 sm:left-10 w-24 h-18 sm:w-32 sm:h-24 ${isDarkMode ? "opacity-2" : "opacity-3"}`}
        >
          <svg viewBox="0 0 100 80" className="w-full h-full">
            <ellipse cx="50" cy="70" rx="45" ry="8" fill="currentColor" />
            <ellipse cx="50" cy="60" rx="40" ry="10" fill="currentColor" />
            <ellipse cx="50" cy="45" rx="35" ry="8" fill="currentColor" />
            <ellipse cx="50" cy="30" rx="30" ry="6" fill="currentColor" />
            <circle cx="50" cy="25" r="3" fill="currentColor" />
          </svg>
        </div>

        {/* Croissants */}
        <div
          className={`absolute top-1/4 right-4 sm:top-1/3 sm:right-20 w-20 h-12 sm:w-28 sm:h-16 ${isDarkMode ? "opacity-2" : "opacity-3"} transform rotate-45`}
        >
          <svg viewBox="0 0 100 60" className="w-full h-full">
            <path
              d="M10 30 Q30 10, 50 30 Q70 50, 90 30"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="15" r="4" cy="30" fill="currentColor" />
            <circle cx="25" r="3" cy="25" fill="currentColor" />
            <circle cx="35" r="3" cy="35" fill="currentColor" />
          </svg>
        </div>

        {/* Utensilios de cocina */}
        <div
          className={`absolute bottom-1/3 left-4 sm:bottom-1/4 sm:left-1/4 w-16 h-24 sm:w-24 sm:h-32 ${isDarkMode ? "opacity-2" : "opacity-3"} transform -rotate-12`}
        >
          <svg viewBox="0 0 80 120" className="w-full h-full">
            {/* Batidor */}
            <rect x="35" y="60" width="10" height="50" fill="currentColor" />
            <circle cx="40" cy="50" r="15" stroke="currentColor" strokeWidth="3" fill="none" />
            <circle cx="40" cy="50" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="40" cy="50" r="5" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
        </div>

        {/* Cupcakes */}
        <div
          className={`absolute bottom-32 right-4 sm:bottom-40 sm:right-1/3 w-16 h-20 sm:w-20 sm:h-24 ${isDarkMode ? "opacity-2" : "opacity-3"}`}
        >
          <svg viewBox="0 0 60 80" className="w-full h-full">
            <path d="M15 50 L45 50 L40 70 L20 70 Z" fill="currentColor" />
            <ellipse cx="30" cy="40" rx="18" ry="12" fill="currentColor" />
            <circle cx="30" cy="35" r="2" fill="currentColor" />
          </svg>
        </div>

        {/* Más elementos distribuidos */}
        <div
          className={`absolute top-2/3 left-8 sm:left-20 w-12 h-12 sm:w-16 sm:h-16 ${isDarkMode ? "opacity-2" : "opacity-3"} transform rotate-12`}
        >
          <svg viewBox="0 0 50 50" className="w-full h-full">
            <circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="25" cy="25" r="3" fill="currentColor" />
          </svg>
        </div>

        <div
          className={`absolute top-1/2 right-4 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 ${isDarkMode ? "opacity-2" : "opacity-3"} transform -rotate-45`}
        >
          <svg viewBox="0 0 60 60" className="w-full h-full">
            <path d="M30 10 L50 50 L10 50 Z" fill="currentColor" />
            <circle cx="30" cy="35" r="3" fill="currentColor" />
          </svg>
        </div>

        {/* Más utensilios distribuidos */}
        <div
          className={`absolute top-1/5 left-1/3 w-14 h-14 sm:w-18 sm:h-18 ${isDarkMode ? "opacity-2" : "opacity-4"} transform rotate-45`}
        >
          <svg viewBox="0 0 60 60" className="w-full h-full">
            {/* Rodillo */}
            <rect x="10" y="25" width="40" height="10" rx="5" fill="currentColor" />
            <circle cx="15" cy="30" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="45" cy="30" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        <div
          className={`absolute top-3/5 right-1/4 w-12 h-16 sm:w-16 sm:h-20 ${isDarkMode ? "opacity-2" : "opacity-4"} transform -rotate-30`}
        >
          <svg viewBox="0 0 50 70" className="w-full h-full">
            {/* Espátula */}
            <rect x="20" y="40" width="10" height="25" fill="currentColor" />
            <ellipse cx="25" cy="25" rx="15" ry="20" fill="currentColor" />
          </svg>
        </div>

        <div
          className={`absolute bottom-1/5 left-1/5 w-16 h-12 sm:w-20 sm:h-16 ${isDarkMode ? "opacity-2" : "opacity-4"} transform rotate-12`}
        >
          <svg viewBox="0 0 70 50" className="w-full h-full">
            {/* Molde para torta */}
            <ellipse cx="35" cy="25" rx="30" ry="20" stroke="currentColor" strokeWidth="3" fill="none" />
            <ellipse cx="35" cy="20" rx="25" ry="15" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        <div
          className={`absolute top-2/5 right-1/5 w-10 h-14 sm:w-14 sm:h-18 ${isDarkMode ? "opacity-2" : "opacity-4"} transform -rotate-15`}
        >
          <svg viewBox="0 0 40 60" className="w-full h-full">
            {/* Manga pastelera */}
            <path d="M20 10 L30 50 L10 50 Z" fill="currentColor" />
            <circle cx="20" cy="8" r="3" fill="currentColor" />
          </svg>
        </div>

        <div
          className={`absolute bottom-2/5 right-2/5 w-12 h-12 sm:w-16 sm:h-16 ${isDarkMode ? "opacity-2" : "opacity-4"} transform rotate-45`}
        >
          <svg viewBox="0 0 50 50" className="w-full h-full">
            {/* Cortador de galletas */}
            <circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
            <rect x="22" y="5" width="6" height="15" fill="currentColor" />
          </svg>
        </div>

        <div
          className={`absolute top-1/6 right-1/3 w-14 h-10 sm:w-18 sm:h-14 ${isDarkMode ? "opacity-2" : "opacity-4"} transform -rotate-20`}
        >
          <svg viewBox="0 0 60 40" className="w-full h-full">
            {/* Tamiz */}
            <circle cx="30" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="none" />
            <rect x="28" y="2" width="4" height="10" fill="currentColor" />
            <circle cx="30" cy="20" r="12" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Efectos de crema untada - adaptados al tema */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className={`absolute top-16 left-4 sm:top-20 sm:left-10 w-24 h-12 sm:w-32 sm:h-16 ${isDarkMode ? "bg-gradient-to-r from-rose-900/10 to-pink-900/10" : "bg-gradient-to-r from-rose-200/10 to-pink-200/10"} rounded-full blur-xl transform rotate-12`}
        ></div>
        <div
          className={`absolute top-1/4 right-4 sm:top-1/3 sm:right-20 w-20 h-10 sm:w-24 sm:h-12 ${isDarkMode ? "bg-gradient-to-l from-green-900/10 to-emerald-900/10" : "bg-gradient-to-l from-green-200/10 to-emerald-200/10"} rounded-full blur-lg transform -rotate-45`}
        ></div>
        <div
          className={`absolute bottom-1/3 left-4 sm:bottom-1/4 sm:left-1/4 w-32 h-16 sm:w-40 sm:h-20 ${isDarkMode ? "bg-gradient-to-r from-rose-900/8 to-pink-900/8" : "bg-gradient-to-r from-rose-200/8 to-pink-200/8"} rounded-full blur-2xl transform rotate-45`}
        ></div>
        <div
          className={`absolute bottom-32 right-4 sm:bottom-40 sm:right-1/3 w-20 h-10 sm:w-28 sm:h-14 ${isDarkMode ? "bg-gradient-to-l from-green-900/10 to-lime-900/10" : "bg-gradient-to-l from-green-200/10 to-lime-200/10"} rounded-full blur-xl transform -rotate-12`}
        ></div>
      </div>
    </>
  )
}
