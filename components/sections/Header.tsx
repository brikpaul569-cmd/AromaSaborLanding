"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ChefHat } from "lucide-react"

interface HeaderProps {
  isDarkMode: boolean
  activeSection: string
  onNavClick: (section: string) => void
  onMenuToggle: () => void
}

export default function Header({ isDarkMode, activeSection, onNavClick, onMenuToggle }: HeaderProps) {
  const { scrollYProgress } = useScroll()
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.95])

  return (
    <motion.header
      className={`fixed top-0 w-full z-40 ${isDarkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-md border-b ${isDarkMode ? "border-gray-800" : "border-rose-100"} transition-all duration-500`}
      style={{ opacity: headerOpacity }}
    >
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-2 sm:space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center">
              <ChefHat className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1
                className={`text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent`}
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Aroma y Sabor
              </h1>
              <p className={`text-xs sm:text-sm text-center ${isDarkMode ? "text-rose-300" : "text-rose-600"}`}>
                Pastelería Gourmet
              </p>
            </div>
          </motion.div>

          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {["inicio", "productos", "historia", "trabajos", "contacto"].map((section) => (
              <button
                key={section}
                onClick={() => onNavClick(section)}
                className={`capitalize transition-all duration-300 text-sm lg:text-base ${
                  activeSection === section
                    ? `${isDarkMode ? "text-rose-400" : "text-rose-600"} font-semibold border-b-2 border-rose-400`
                    : `${isDarkMode ? "text-gray-300 hover:text-rose-400" : "text-gray-600 hover:text-rose-600"}`
                }`}
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                {section === "trabajos" ? "Nuestros Trabajos" : section}
              </button>
            ))}
          </nav>

          {/* Menú móvil hamburguesa */}
          <div className="md:hidden">
            <button onClick={onMenuToggle} className={`${isDarkMode ? "text-white" : "text-gray-800"}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
