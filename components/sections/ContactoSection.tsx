"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Phone, MapPin } from "lucide-react"
import { BUSINESS_CONFIG } from "@/lib/config"

interface ContactoSectionProps {
  isDarkMode: boolean
}

export default function ContactoSection({ isDarkMode }: ContactoSectionProps) {
  return (
    <section
      id="contacto"
      className={`py-16 sm:py-20 ${isDarkMode ? "bg-gradient-to-br from-black to-green-900/30" : "bg-gradient-to-br from-green-100 to-emerald-100"} relative`}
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
            className={`mb-4 ${isDarkMode ? "bg-green-900/50 text-green-200" : "bg-green-200 text-green-900"} text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            📞 Contáctanos
          </Badge>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-4 sm:mb-6`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            ¿Listo para una Experiencia Única?
          </h2>
          <p
            className={`text-lg sm:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} max-w-3xl mx-auto px-4`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Estamos aquí para crear experiencias gastronómicas únicas. Contáctanos por WhatsApp y hagamos realidad tus
            sueños más dulces y saludables.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card
              className={`p-6 sm:p-8 lg:p-12 border-0 shadow-xl ${isDarkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-sm`}
            >
              <div className="text-center max-w-2xl mx-auto">
                <h3
                  className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-6 sm:mb-8`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Información de Contacto
                </h3>
                <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
                  <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-green-700" />
                    </div>
                    <div className="text-left">
                    <p
                      className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-800"} text-lg sm:text-xl`}
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {BUSINESS_CONFIG.phone}
                    </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-lime-700" />
                    </div>
                    <div className="text-left">
                    <p
                      className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-800"} text-lg sm:text-xl`}
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {BUSINESS_CONFIG.address}
                    </p>
                    </div>
                  </div>
                </div>

                <h4
                  className={`text-xl sm:text-2xl font-semibold ${isDarkMode ? "text-white" : "text-gray-800"} mb-6 sm:mb-8`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Horarios de Atención
                </h4>
                <div
                  className={`space-y-3 sm:space-y-4 ${isDarkMode ? "text-gray-300" : "text-gray-700"} text-base sm:text-lg mb-8 sm:mb-12`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  <p>Lunes a Viernes: {BUSINESS_CONFIG.hours.weekdays}</p>
                  <p>Sábados: {BUSINESS_CONFIG.hours.saturday}</p>
                  <p>Domingos: {BUSINESS_CONFIG.hours.sunday}</p>
                </div>

                <p
                  className={`text-base sm:text-lg ${isDarkMode ? "text-gray-300" : "text-gray-600"} mb-4`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  ¡Usa nuestro botón de torta para contactarnos directamente! 🍰
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
