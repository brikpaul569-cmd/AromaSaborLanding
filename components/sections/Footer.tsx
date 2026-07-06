"use client"

import { motion } from "framer-motion"
import { ChefHat, Instagram, Facebook, Youtube } from "lucide-react"
import { CakeIcon } from "@/components/icons/CakeIcon"

interface FooterProps {
  isDarkMode: boolean
}

export default function Footer({ isDarkMode }: FooterProps) {
  return (
    <footer
      className={`${isDarkMode ? "bg-black/80" : "bg-gradient-to-r from-rose-600/80 to-pink-600/80"} backdrop-blur-md text-white py-12 sm:py-16 relative`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                <ChefHat className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>
                  Aroma y Sabor
                </h3>
                <p
                  className={`text-sm ${isDarkMode ? "text-gray-300" : "text-rose-100"}`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Pastelería Gourmet
                </p>
              </div>
            </div>
            <p
              className={`${isDarkMode ? "text-gray-300" : "text-rose-100"} leading-relaxed text-sm sm:text-base`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Creando experiencias gastronómicas únicas desde 2015 con ingredientes premium y técnicas artesanales que
              despiertan emociones.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4
              className="text-base sm:text-lg font-semibold mb-4 sm:mb-6"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Productos Gourmet
            </h4>
            <ul
              className={`space-y-2 sm:space-y-3 ${isDarkMode ? "text-gray-300" : "text-rose-100"} text-sm sm:text-base`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tortas Artesanales
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Catering Premium
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Eventos Especiales
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Celebraciones Únicas
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4
              className="text-base sm:text-lg font-semibold mb-4 sm:mb-6"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Contacto
            </h4>
            <ul
              className={`space-y-2 sm:space-y-3 ${isDarkMode ? "text-gray-300" : "text-rose-100"} text-sm sm:text-base`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              <li>+57 300 123 4567</li>
              <li>Calle 123 #45-67, Bogotá</li>
              <li>Lun-Vie: 8AM-7PM</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4
              className="text-base sm:text-lg font-semibold mb-4 sm:mb-6"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Síguenos
            </h4>
            <div className="flex space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="hover:scale-110 transition-transform"
              >
                <CakeIcon>
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                </CakeIcon>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="hover:scale-110 transition-transform"
              >
                <CakeIcon>
                  <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                </CakeIcon>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="hover:scale-110 transition-transform"
              >
                <CakeIcon>
                  <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                </CakeIcon>
              </motion.a>
            </div>
            <p
              className={`${isDarkMode ? "text-gray-300" : "text-rose-100"} text-xs sm:text-sm`}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Comparte tus momentos dulces con #AromaYSabor
            </p>
          </motion.div>
        </div>

        <div
          className={`border-t ${isDarkMode ? "border-gray-700" : "border-rose-400"} mt-8 sm:mt-12 pt-6 sm:pt-8 text-center`}
        >
          <p
            className={`${isDarkMode ? "text-gray-300" : "text-rose-100"} text-sm sm:text-base`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            © 2025 Aroma y Sabor. Todos los derechos reservados. Hecho con ❤️ para despertar emociones a través del
            sabor.
          </p>
        </div>
      </div>
    </footer>
  )
}
