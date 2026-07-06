"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"
import { PastryLogo } from "@/components/icons/PastryLogo"
import { FirmaYerses } from "@/components/icons/FirmaYerses"

interface HeroSectionProps {
  isDarkMode: boolean
  showVideo: boolean
  onToggleVideo: () => void
  onCtaProductos: () => void
  onCtaTrabajos: () => void
}

export default function HeroSection({
  isDarkMode,
  showVideo,
  onToggleVideo,
  onCtaProductos,
  onCtaTrabajos,
}: HeroSectionProps) {
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.8])

  return (
    <motion.section
      id="inicio"
      className="pt-20 sm:pt-24 pb-12 sm:pb-16 relative overflow-hidden min-h-screen flex items-center"
      style={{ y: heroY, opacity: heroOpacity }}
    >
      {/* Fondo super suave */}
      <div
        className={`absolute inset-0 z-0 ${isDarkMode ? "bg-gradient-to-br from-black via-gray-900/50 to-black" : "bg-gradient-to-br from-rose-50/30 via-pink-50/20 to-orange-50/30"}`}
      ></div>

      {/* Video de fondo opcional */}
      {showVideo && (
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover opacity-20"
            poster="/placeholder.svg?height=1080&width=1920"
          >
            <source src="/video-presentacion.mp4" type="video/mp4" />
          </video>
          <div className={`absolute inset-0 ${isDarkMode ? "bg-black/60" : "bg-white/40"}`}></div>
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {/* Logo profesional de pastel */}
            <div className="flex items-center justify-center mb-4 sm:mb-6">
              <PastryLogo />
              <span
                className={`ml-2 sm:ml-3 text-base sm:text-lg font-medium ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Desde 2015
              </span>
            </div>

            <h2
              className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-6 sm:mb-8 leading-tight`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Sabores que
              <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                {" "}
                despiertan emociones
              </span>
            </h2>

            {/* Firma de Yerses Malagon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6 sm:mb-8"
            >
              <FirmaYerses isDarkMode={isDarkMode} />
            </motion.div>

            <p
              className={`text-lg sm:text-xl lg:text-2xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto px-4`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Tortas artesanales y postres gourmet que transforman cada momento en una experiencia única e
              inolvidable.
            </p>

            {/* Imagen principal centrada */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, rotate: [0, 1, -1, 0] }}
              transition={{
                duration: 1.2,
                delay: 0.3,
                ease: "easeInOut",
                times: [0, 0.6, 0.8, 1],
              }}
              className="relative mb-8 sm:mb-12"
            >
              <div className="relative z-10 max-w-xl sm:max-w-2xl mx-auto">
                <Image
                  src="/placeholder.svg?height=500&width=800"
                  alt="Aroma y Sabor - Pastelería Gourmet"
                  width={800}
                  height={500}
                  className="rounded-2xl sm:rounded-3xl shadow-2xl w-full h-auto"
                />
                {!showVideo && (
                  <button
                    onClick={onToggleVideo}
                    className="absolute inset-0 bg-black/20 rounded-2xl sm:rounded-3xl flex items-center justify-center group hover:bg-black/30 transition-all duration-300"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-rose-700 ml-1" />
                    </div>
                  </button>
                )}
              </div>
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-rose-300/30 to-pink-300/30 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-pink-300/20 to-rose-300/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-base sm:text-lg"
                onClick={onCtaProductos}
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Explorar Tortas
              </Button>
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-base sm:text-lg"
                onClick={onCtaTrabajos}
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Ver Nuestros Trabajos
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
