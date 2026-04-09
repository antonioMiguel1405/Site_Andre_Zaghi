"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const WA_AGENDAR = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Olá André, vim pelo site e gostaria de agendar uma visita."
)}`

export default function Navbar({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(alwaysSolid)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (alwaysSolid) return
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [alwaysSolid])

  const solid = scrolled || alwaysSolid
  const textColor = solid ? "text-brand-dark" : "text-white"
  const linkHover = solid
    ? "hover:text-brand-accent"
    : "hover:text-white/70"

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className={`text-lg font-light tracking-wide transition-colors duration-300 ${textColor}`}
        >
          André Zaghi
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/#imoveis"
            className={`text-sm transition-colors duration-300 ${textColor} ${linkHover}`}
          >
            Imóveis
          </Link>
          <Link
            href="/#anuncie"
            className={`text-sm transition-colors duration-300 ${textColor} ${linkHover}`}
          >
            Anuncie Comigo
          </Link>
          <a
            href={WA_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-brand-accent px-5 py-2 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90"
          >
            Agendar Visita
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`transition-colors duration-300 md:hidden ${textColor}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" as const }}
            className="absolute left-0 right-0 top-16 flex flex-col gap-5 bg-white px-6 py-5 shadow-md md:hidden"
          >
            <Link
              href="/#imoveis"
              className="text-sm text-brand-dark transition-colors duration-300 hover:text-brand-accent"
              onClick={() => setMenuOpen(false)}
            >
              Imóveis
            </Link>
            <Link
              href="/#anuncie"
              className="text-sm text-brand-dark transition-colors duration-300 hover:text-brand-accent"
              onClick={() => setMenuOpen(false)}
            >
              Anuncie Comigo
            </Link>
            <a
              href={WA_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-brand-accent px-5 py-2 text-center text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90"
              onClick={() => setMenuOpen(false)}
            >
              Agendar Visita
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
