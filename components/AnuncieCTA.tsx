"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function AnuncieCTA() {
  return (
    <section id="anuncie" className="py-24 bg-brand-dark">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-white leading-snug mb-5 text-center"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300 }}
          >
            Seu imóvel vendido mais rápido e pelo preço certo.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[#9A9A9A] mb-10 text-center leading-relaxed"
          >
            Atendo proprietários que buscam agilidade e transparência.
            <br className="hidden sm:block" /> Sem burocracia, sem enrolação.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Nome completo"
              className="bg-transparent border border-white/20 text-white placeholder:text-white/40 px-5 py-3.5 text-sm focus:outline-none focus:border-brand-accent transition-colors duration-300"
            />
            <input
              type="tel"
              placeholder="(11) 99999-9999"
              className="bg-transparent border border-white/20 text-white placeholder:text-white/40 px-5 py-3.5 text-sm focus:outline-none focus:border-brand-accent transition-colors duration-300"
            />
            <input
              type="text"
              placeholder="Ex: Apartamento, 3 quartos, Jardins"
              className="bg-transparent border border-white/20 text-white placeholder:text-white/40 px-5 py-3.5 text-sm focus:outline-none focus:border-brand-accent transition-colors duration-300"
            />
            <button
              type="button"
              className="bg-brand-accent text-white font-medium py-4 text-sm tracking-wide hover:opacity-90 transition-opacity duration-300 mt-1"
            >
              Quero Anunciar
            </button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-[#9A9A9A] text-xs mt-5 text-center"
          >
            Respondo em até 2 horas em dias úteis.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
