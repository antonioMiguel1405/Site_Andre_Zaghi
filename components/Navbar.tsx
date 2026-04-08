"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const WA_AGENDAR = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Olá André, vim pelo site e gostaria de agendar uma visita."
)}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // 50px dá margem real antes de sair do Hero
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColor = scrolled ? "text-brand-dark" : "text-white";
  const linkHover = scrolled
    ? "hover:text-brand-accent"
    : "hover:text-white/70";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <span
          className={`font-light text-[18px] tracking-wide transition-colors duration-300 ${textColor}`}
        >
          André Zaghi
        </span>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#imoveis"
            className={`text-sm transition-colors duration-300 ${textColor} ${linkHover}`}
          >
            Imóveis
          </a>
          <a
            href="#anuncie"
            className={`text-sm transition-colors duration-300 ${textColor} ${linkHover}`}
          >
            Anuncie Comigo
          </a>
          <a
            href={WA_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-accent text-white text-sm font-medium px-5 py-2 rounded-sm transition-opacity duration-300 hover:opacity-90"
          >
            Agendar Visita
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden transition-colors duration-300 ${textColor}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown — animado */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" as const }}
            className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-md py-5 flex flex-col gap-5 px-6"
          >
            <a
              href="#imoveis"
              className="text-sm text-brand-dark hover:text-brand-accent transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Imóveis
            </a>
            <a
              href="#anuncie"
              className="text-sm text-brand-dark hover:text-brand-accent transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Anuncie Comigo
            </a>
            <a
              href={WA_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-accent text-white text-sm font-medium px-5 py-2 rounded-sm text-center hover:opacity-90 transition-opacity duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Agendar Visita
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
