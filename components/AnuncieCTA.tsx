"use client"

import { motion, type Variants } from "framer-motion"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function AnuncieCTA() {
  return (
    <section id="anuncie" className="bg-brand-dark py-24">
      <div className="mx-auto max-w-2xl px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h2
            variants={fadeUp}
            className="mb-5 text-center leading-snug text-white"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300 }}
          >
            Seu imóvel vendido mais rápido e pelo preço certo.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mb-10 text-center leading-relaxed text-[#9A9A9A]"
          >
            Atendo proprietários que buscam agilidade e transparência.
            <br className="hidden sm:block" /> Sem burocracia, sem enrolação.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Nome completo"
              className="border border-white/20 bg-transparent px-5 py-3.5 text-sm text-white transition-colors duration-300 placeholder:text-white/40 focus:border-brand-accent focus:outline-none"
            />
            <input
              type="tel"
              placeholder="(11) 99999-9999"
              className="border border-white/20 bg-transparent px-5 py-3.5 text-sm text-white transition-colors duration-300 placeholder:text-white/40 focus:border-brand-accent focus:outline-none"
            />
            <input
              type="text"
              placeholder="Ex: Apartamento, 3 quartos, Jardins"
              className="border border-white/20 bg-transparent px-5 py-3.5 text-sm text-white transition-colors duration-300 placeholder:text-white/40 focus:border-brand-accent focus:outline-none"
            />
            <button
              type="button"
              className="mt-1 bg-brand-accent py-4 text-sm font-medium tracking-wide text-white transition-opacity duration-300 hover:opacity-90"
            >
              Quero Anunciar
            </button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-center text-xs text-[#9A9A9A]"
          >
            Respondo em até 2 horas em dias úteis.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
