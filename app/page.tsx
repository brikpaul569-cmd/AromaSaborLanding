"use client"

import { useState, useEffect, useCallback } from "react"
import { useTheme } from "next-themes"
import { BUSINESS_CONFIG } from "@/lib/config"
import Header from "@/components/sections/Header"
import HeroSection from "@/components/sections/HeroSection"
import ProductosSection from "@/components/sections/ProductosSection"
import HistoriaSection from "@/components/sections/HistoriaSection"
import TrabajosSection from "@/components/sections/TrabajosSection"
import ContactoSection from "@/components/sections/ContactoSection"
import Footer from "@/components/sections/Footer"
import BackgroundElements from "@/components/sections/BackgroundElements"
import FloatingButtons from "@/components/sections/FloatingButtons"
import MobileMenu from "@/components/sections/MobileMenu"

export default function AromaSaborLanding() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const isDarkMode = mounted ? resolvedTheme === "dark" : false
  const [activeSection, setActiveSection] = useState("inicio")
  const [showVideo, setShowVideo] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => setMounted(true), [])

  // Detectar scroll para sección activa y botón de subir
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "productos", "historia", "trabajos", "contacto"]
      const scrollPosition = window.scrollY + 100

      setShowScrollTop(window.scrollY > 300)

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const openWhatsApp = () => {
    const { number, message } = BUSINESS_CONFIG.whatsapp
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const toggleTheme = () => {
    setTheme(isDarkMode ? "light" : "dark")
  }

  const handleMenuToggle = useCallback(() => {
    setMobileMenuOpen((prev) => !prev)
  }, [])

  const handleMobileNav = useCallback(
    (section: string) => {
      scrollToSection(section)
      setMobileMenuOpen(false)
    },
    []
  )

  const themeClasses = isDarkMode
    ? "bg-black text-white"
    : "bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 text-gray-800"

  return (
    <div
      className={`min-h-screen ${themeClasses} relative overflow-hidden transition-all duration-1000`}
      style={{ fontFamily: "'Dancing Script', 'Brush Script MT', cursive" }}
    >
      <BackgroundElements isDarkMode={isDarkMode} />

      <MobileMenu
        isDarkMode={isDarkMode}
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavClick={handleMobileNav}
      />

      <FloatingButtons
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        showScrollTop={showScrollTop}
        onScrollToTop={scrollToTop}
        onWhatsApp={openWhatsApp}
      />

      <Header
        isDarkMode={isDarkMode}
        activeSection={activeSection}
        onNavClick={scrollToSection}
        onMenuToggle={handleMenuToggle}
      />

      <HeroSection
        isDarkMode={isDarkMode}
        showVideo={showVideo}
        onToggleVideo={() => setShowVideo(!showVideo)}
        onCtaProductos={() => scrollToSection("productos")}
        onCtaTrabajos={() => scrollToSection("trabajos")}
      />

      <ProductosSection isDarkMode={isDarkMode} />

      <HistoriaSection isDarkMode={isDarkMode} />

      <TrabajosSection isDarkMode={isDarkMode} />

      <ContactoSection isDarkMode={isDarkMode} />

      <Footer isDarkMode={isDarkMode} />
    </div>
  )
}
