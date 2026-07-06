"use client"

import { motion } from "framer-motion"
import { ArrowUp, MessageCircle } from "lucide-react"
import { CupcakeIcon, CroissantIcon } from "@/components/icons/ThemeIcons"

interface FloatingButtonsProps {
  isDarkMode: boolean
  onToggleTheme: () => void
  showScrollTop: boolean
  onScrollToTop: () => void
  onWhatsApp: () => void
}

export default function FloatingButtons({
  isDarkMode,
  onToggleTheme,
  showScrollTop,
  onScrollToTop,
  onWhatsApp,
}: FloatingButtonsProps) {
  return (
    <>
      {/* Botón de tema clickeable con iconos de pastelería */}
      <button onClick={onToggleTheme} className="fixed top-4 right-4 z-50 group">
        <div
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center ${isDarkMode ? "bg-gray-800 text-yellow-400 shadow-lg shadow-yellow-400/20" : "bg-white text-orange-500 shadow-lg"} transition-all duration-500 hover:scale-110`}
        >
          {isDarkMode ? <CroissantIcon /> : <CupcakeIcon />}
        </div>
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {isDarkMode ? "Modo día" : "Modo noche"}
        </div>
      </button>

      {/* Botón para volver arriba */}
      <motion.button
        onClick={onScrollToTop}
        className={`fixed bottom-6 left-4 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center ${isDarkMode ? "bg-gray-800 text-white shadow-lg" : "bg-white text-gray-800 shadow-lg"} transition-all duration-300 hover:scale-110`}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.button>

      {/* Botón WhatsApp como torta circular */}
      <motion.button
        onClick={onWhatsApp}
        className="fixed bottom-6 right-4 sm:right-6 z-50 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <div className="relative">
          {/* Base circular de la torta */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-b from-green-400 to-green-500 rounded-full shadow-2xl"></div>
          {/* Capa de crema circular */}
          <div className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full shadow-lg opacity-90"></div>
          {/* Decoración de crema superior */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-b from-yellow-50 to-yellow-100 rounded-full shadow-sm"></div>
          {/* Icono de WhatsApp bien visible */}
          <div className="absolute inset-0 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-green-700 z-10 drop-shadow-lg" />
          </div>
          {/* Tooltip mejorado */}
          <div className="absolute -top-12 sm:-top-14 right-0 bg-green-600 text-white px-2 py-1 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
            WhatsApp 💬
            <div className="absolute top-full right-3 sm:right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-green-600"></div>
          </div>
        </div>
      </motion.button>
    </>
  )
}
