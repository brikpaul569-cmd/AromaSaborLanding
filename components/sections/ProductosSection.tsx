"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Image from "next/image"
import { tortasArtesanales as fallbackProductos } from "@/lib/data"
import type { Torta } from "@/lib/types"

interface ProductosSectionProps {
  isDarkMode: boolean
}

export default function ProductosSection({ isDarkMode }: ProductosSectionProps) {
  const [productos, setProductos] = useState<Torta[]>(fallbackProductos)
  const [loading, setLoading] = useState(true)
  const tortasScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch("/api/productos")
        if (!res.ok) throw new Error("API no disponible")
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          setProductos(data)
        }
      } catch {
        // fallback a datos locales si Supabase no está configurado
        console.warn("Supabase no disponible, usando datos locales")
      } finally {
        setLoading(false)
      }
    }
    fetchProductos()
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
      id="productos"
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
            className={`mb-4 ${isDarkMode ? "bg-rose-900/50 text-rose-200" : "bg-rose-100 text-rose-800"} text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            🍰 Especialidades de Pastelería
          </Badge>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-4 sm:mb-6`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Tortas Artesanales
          </h2>
          <p
            className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} max-w-3xl mx-auto px-4`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Cada torta es una obra de arte elaborada con ingredientes premium y técnicas tradicionales.
          </p>
        </motion.div>

        {/* Galería estilo Netflix */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Botones de navegación */}
          <button
            onClick={() => scrollGallery(tortasScrollRef, "left")}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => scrollGallery(tortasScrollRef, "right")}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Contenedor de scroll horizontal */}
          <div
            ref={tortasScrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {productos.map((torta, index) => (
              <motion.div
                key={torta.nombre}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="flex-shrink-0 w-72 sm:w-80"
              >
                <Card
                  className={`overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-sm group`}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={torta.imagen || "/placeholder.svg"}
                      alt={torta.nombre}
                      width={300}
                      height={400}
                      className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge
                        className="bg-rose-100 text-rose-800 font-bold text-sm px-2 py-1"
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {torta.precio}
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge
                        className="bg-pink-100 text-pink-800 text-xs px-2 py-1"
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {torta.categoria}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-4 sm:p-6">
                    <h4
                      className={`text-lg sm:text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-2`}
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {torta.nombre}
                    </h4>
                    <p
                      className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} text-sm leading-relaxed`}
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {torta.descripcion}
                    </p>
                    <div className="flex items-center mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                      <span className={`ml-2 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>(4.9)</span>
                    </div>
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
