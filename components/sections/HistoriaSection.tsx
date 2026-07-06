"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface HistoriaSectionProps {
  isDarkMode: boolean
}

export default function HistoriaSection({ isDarkMode }: HistoriaSectionProps) {
  return (
    <section
      id="historia"
      className={`py-16 sm:py-20 ${isDarkMode ? "bg-gradient-to-br from-black/30 to-rose-900/10" : "bg-gradient-to-br from-rose-100/30 to-pink-100/30"} relative`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge
              className={`mb-4 ${isDarkMode ? "bg-rose-900/50 text-rose-200" : "bg-rose-200 text-rose-900"} text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              👨‍🍳 Nuestra Historia
            </Badge>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-6 sm:mb-8`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Una Pasión que se Convirtió en Arte Gourmet
            </h2>
            <div
              className={`space-y-6 sm:space-y-8 ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed text-lg sm:text-xl max-w-3xl mx-auto`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              <p>
                Todo comenzó en 2015 cuando nuestro maestro pastelero Yerses Malagon decidió elevar la repostería
                tradicional a un nivel gourmet, combinando técnicas clásicas francesas con sabores locales únicos.
              </p>
              <p>
                Con más de 8 años perfeccionando cada receta, hemos creado un universo de sabores que despierta
                emociones y crea memorias inolvidables en cada bocado.
              </p>
              <p>
                Utilizamos únicamente ingredientes premium: chocolate belga, vainilla de Madagascar, café colombiano
                de origen y frutas de temporada seleccionadas personalmente.
              </p>
            </div>

            {/* Estadísticas centradas */}
            <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-8 sm:gap-12 max-w-2xl mx-auto">
              <div className="text-center">
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-rose-600 mb-2"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  8+
                </div>
                <div
                  className={`text-sm sm:text-base ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Años de Maestría
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-600 mb-2"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  2500+
                </div>
                <div
                  className={`text-sm sm:text-base ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Clientes Satisfechos
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-rose-500 mb-2"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  75+
                </div>
                <div
                  className={`text-sm sm:text-base ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Creaciones Únicas
                </div>
              </div>
            </div>

            {/* Galería de imágenes centrada */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-12 sm:mt-16"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Chef trabajando"
                  width={200}
                  height={200}
                  className="rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover hover:scale-105 transition-transform duration-300"
                />
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Proceso artesanal"
                  width={200}
                  height={200}
                  className="rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover hover:scale-105 transition-transform duration-300 mt-4 lg:mt-6"
                />
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Ingredientes premium"
                  width={200}
                  height={200}
                  className="rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover hover:scale-105 transition-transform duration-300 -mt-4 lg:-mt-6"
                />
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Clientes satisfechos"
                  width={200}
                  height={200}
                  className="rounded-xl shadow-lg w-full h-32 sm:h-40 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
