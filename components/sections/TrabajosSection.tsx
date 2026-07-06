"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Leaf, Play } from "lucide-react"
import Image from "next/image"
import { trabajosRealizados as fallbackTrabajos } from "@/lib/data"
import type { Trabajo } from "@/lib/types"

interface TrabajosSectionProps {
  isDarkMode: boolean
}

export default function TrabajosSection({ isDarkMode }: TrabajosSectionProps) {
  const [trabajos, setTrabajos] = useState<Trabajo[]>(fallbackTrabajos)
  const [loading, setLoading] = useState(true)
  const trabajosScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const res = await fetch("/api/eventos")
        if (!res.ok) throw new Error("API no disponible")
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          // mapear desde el schema de Supabase al formato que usa el componente
          const mapped = data.map((e: Record<string, unknown>) => ({
            titulo: e.titulo as string,
            descripcion: e.descripcion as string,
            media: (e.video as string) || "/placeholder.svg",
            tipo: "video" as const,
            fecha: "",
            color: (e.color as string) || "green",
          }))
          setTrabajos(mapped)
        }
      } catch {
        console.warn("Supabase no disponible, usando datos locales")
      } finally {
        setLoading(false)
      }
    }
    fetchEventos()
  }, [])

  const scrollGallery = (ref: React.RefObject<HTMLDivElement>, direction: "left" | "right") => {
    if (ref.current) {
      const scrollAmount = 320
      const newScrollLeft =
        direction === "left" ? ref.current.scrollLeft - scrollAmount : ref.current.scrollLeft + scrollAmount

      ref.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      })
    }
  }

  return (
    <section
      id="trabajos"
      className={`py-16 sm:py-20 ${isDarkMode ? "bg-gray-900/30" : "bg-white/30"} backdrop-blur-sm relative`}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <Badge
            className={`mb-4 ${isDarkMode ? "bg-green-900/50 text-green-200" : "bg-green-100 text-green-800"} text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            🎥 Nuestros Trabajos
          </Badge>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-4 sm:mb-6`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Eventos y Catering Realizados
          </h2>
          <p
            className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} max-w-3xl mx-auto px-4`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Descubre algunos de los eventos y celebraciones que hemos tenido el honor de endulzar con nuestras
            creaciones.
          </p>
        </motion.div>

        {/* Galería estilo Netflix para trabajos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Botones de navegación */}
          <button
            onClick={() => scrollGallery(trabajosScrollRef, "left")}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => scrollGallery(trabajosScrollRef, "right")}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Contenedor de scroll horizontal */}
          <div
            ref={trabajosScrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {trabajos.map((trabajo, index) => (
              <motion.div
                key={trabajo.titulo}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="flex-shrink-0 w-80 sm:w-96"
              >
                <Card
                  className={`overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-sm group`}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={trabajo.media || "/placeholder.svg"}
                      alt={trabajo.titulo}
                      width={400}
                      height={300}
                      className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Indicador de tipo de media */}
                    <div className="absolute top-3 left-3">
                      <Badge
                        className={`${trabajo.tipo === "video" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"} text-xs px-2 py-1`}
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {trabajo.tipo === "video" ? "🎥 Video" : "📸 Imagen"}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge
                        className="bg-green-100 text-green-800 text-xs px-2 py-1"
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {trabajo.fecha}
                      </Badge>
                    </div>
                    {/* Overlay de play para videos */}
                    {trabajo.tipo === "video" && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-all duration-300">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 text-gray-700 ml-1" />
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Leaf className="w-5 h-5 text-green-500" />
                      <h3
                        className={`text-lg sm:text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {trabajo.titulo}
                      </h3>
                    </div>
                    <p
                      className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} text-sm leading-relaxed`}
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {trabajo.descripcion}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
