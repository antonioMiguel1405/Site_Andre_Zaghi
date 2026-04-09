"use client"

import Image from "next/image"
import { motion, type Variants } from "framer-motion"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
}

const textContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const stats = [
  { value: "R$ 2M+", label: "em intermediações" },
  { value: "4 bairros", label: "mapeados e analisados" },
  { value: "48h", label: "tempo médio de resposta" },
]

export default function About() {
  return (
    <section className="bg-brand-bg py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Photo */}
          <motion.div
            className="relative aspect-square overflow-hidden rounded-lg"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
          >
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
              alt="André Zaghi, corretor de imóveis em São Paulo"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs uppercase tracking-[0.2em] text-brand-accent"
            >
              sobre o André
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mb-6 leading-snug text-brand-dark"
              style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300 }}
            >
              Curadoria é o que separa um bom negócio de um ótimo negócio.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mb-4 leading-relaxed text-brand-muted"
            >
              Especializado em apartamentos com potencial de reforma nos bairros
              mais valorizados de São Paulo, André garimpeia imóveis subavaliados
              que, com o olhar certo, se tornam as melhores oportunidades do
              mercado.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="leading-relaxed text-brand-muted"
            >
              Criado no interior de SP, trouxe para a capital um jeito direto de
              trabalhar: sem enrolação, com profundo conhecimento de Jardins,
              Higienópolis, Bela Vista e Centro. Um olhar de fora que enxerga o
              que quem está dentro já não vê.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-8 border-t border-brand-dark/10 pt-8"
            >
              {stats.map((stat) => (
                <div key={stat.value}>
                  <p
                    className="text-brand-accent"
                    style={{ fontSize: 32, fontWeight: 300, lineHeight: 1 }}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[13px] text-brand-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
