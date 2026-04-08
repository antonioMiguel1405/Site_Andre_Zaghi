"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const textContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const stats = [
  { value: "R$ 2M+", label: "em intermediações" },
  { value: "4 bairros", label: "mapeados e analisados" },
  { value: "48h", label: "tempo médio de resposta" },
];

export default function About() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Foto */}
          <motion.div
            className="relative aspect-square rounded-lg overflow-hidden"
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

          {/* Texto */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-[0.2em] text-brand-accent mb-4"
            >
              sobre o André
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-brand-dark leading-snug mb-6"
              style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300 }}
            >
              Curadoria é o que separa um bom negócio de um ótimo negócio.
            </motion.h2>

            <motion.p variants={fadeUp} className="text-brand-muted leading-relaxed mb-4">
              Especializado em apartamentos com potencial de reforma nos bairros
              mais valorizados de São Paulo, André garimpeia imóveis subavaliados
              que, com o olhar certo, se tornam as melhores oportunidades do
              mercado.
            </motion.p>

            <motion.p variants={fadeUp} className="text-brand-muted leading-relaxed">
              Criado no interior de SP, trouxe para a capital um jeito direto de
              trabalhar: sem enrolação, com profundo conhecimento de Jardins,
              Higienópolis, Bela Vista e Centro. Um olhar de fora que enxerga o
              que quem está dentro já não vê.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-brand-dark/10"
            >
              {stats.map((stat) => (
                <div key={stat.value}>
                  <p
                    className="text-brand-accent"
                    style={{ fontSize: 32, fontWeight: 300, lineHeight: 1 }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-brand-muted text-[13px] mt-2">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
