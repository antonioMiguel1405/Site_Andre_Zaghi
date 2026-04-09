"use client"

import Image from "next/image"
import { motion, type Variants } from "framer-motion"

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
        alt="Apartamento de luxo reformado"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <motion.div
            className="max-w-2xl"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={fadeUp}
              className="mb-6 font-light leading-tight text-white"
              style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300 }}
            >
              O olhar do interior nos melhores m² de SP.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-10 text-lg leading-relaxed text-white/80"
            >
              Curadoria de apartamentos com potencial de reforma em Jardins,
              Higienópolis, Bela Vista e Centro.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="#imoveis"
                className="rounded-sm bg-brand-accent px-8 py-3 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90"
              >
                Ver Imóveis
              </a>
              <a
                href="#anuncie"
                className="rounded-sm border border-white bg-transparent px-8 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-white/10"
              >
                Anunciar Imóvel
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
