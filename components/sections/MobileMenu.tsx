"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface MobileMenuProps {
  isDarkMode: boolean
  open: boolean
  onClose: () => void
  onNavClick: (section: string) => void
}

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Productos" },
  { id: "historia", label: "Historia" },
  { id: "trabajos", label: "Nuestros Trabajos" },
  { id: "contacto", label: "Contacto" },
]

export default function MobileMenu({ isDarkMode, open, onClose, onNavClick }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={`fixed top-0 right-0 z-50 h-full w-72 shadow-2xl md:hidden ${
              isDarkMode ? "bg-gray-900 border-l border-gray-800" : "bg-white border-l border-rose-100"
            }`}
          >
            <div className="flex items-center justify-between p-6 pb-4">
              <div>
                <h2
                  className={`text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Aroma y Sabor
                </h2>
                <p className={`text-xs ${isDarkMode ? "text-rose-300" : "text-rose-600"}`}>Pastelería Gourmet</p>
              </div>
              <button
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${
                  isDarkMode ? "hover:bg-gray-800 text-gray-300" : "hover:bg-rose-50 text-gray-600"
                }`}
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="px-4 py-2 space-y-1">
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => onNavClick(section.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-lg transition-all duration-200 ${
                    isDarkMode
                      ? "text-gray-200 hover:bg-rose-900/30 hover:text-rose-400 active:bg-rose-900/50"
                      : "text-gray-700 hover:bg-rose-50 hover:text-rose-600 active:bg-rose-100"
                  }`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  {section.label}
                </motion.button>
              ))}
            </nav>

            <div className={`absolute bottom-0 left-0 right-0 p-6 border-t ${isDarkMode ? "border-gray-800" : "border-rose-100"}`}>
              <p className={`text-xs text-center ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}>
                🍰 Hecho con amor por Aroma y Sabor
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
