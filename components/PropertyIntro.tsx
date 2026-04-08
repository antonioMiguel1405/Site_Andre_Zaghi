"use client";

import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function PropertyIntro() {
  return (
    <section id="imoveis" className="bg-brand-bg py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="border-y border-brand-dark/10 py-10 md:py-14"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.2em] text-brand-accent mb-5"
          >
            em curadoria
          </motion.p>

          <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:items-end">
            <motion.h2
              variants={fadeUp}
              className="text-brand-dark leading-tight max-w-3xl"
              style={{ fontSize: "clamp(30px, 4vw, 52px)", fontWeight: 300 }}
            >
              Apartamentos com potencial de reforma, escolhidos pelo que o
              mercado ainda nao viu.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-brand-muted leading-relaxed max-w-xl"
            >
              A leitura passa por planta, edificio, rua e margem de
              valorizacao. Jardins, Higienopolis, Bela Vista e Centro entram
              aqui quando existe oportunidade real, nao apenas metragem.
            </motion.p>
          </div>

          {/* <PropertyGrid /> integrar aqui quando o Dev B entregar a vitrine */}
        </motion.div>
      </div>
    </section>
  );
}
