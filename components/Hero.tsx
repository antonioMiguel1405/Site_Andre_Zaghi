"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
        alt="Apartamento de luxo reformado"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            className="max-w-2xl"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={fadeUp}
              className="text-white font-light leading-tight mb-6"
              style={{
                fontSize: "clamp(40px, 6vw, 72px)",
                fontWeight: 300,
              }}
            >
              O olhar do interior nos melhores m² de SP.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white/80 text-lg leading-relaxed mb-10"
              style={{ fontWeight: 400 }}
            >
              Curadoria de apartamentos com potencial de reforma em Jardins,
              Higienópolis, Bela Vista e Centro.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="#imoveis"
                className="bg-brand-accent text-white font-medium px-8 py-3 rounded-sm text-sm hover:opacity-90 transition-opacity duration-300"
              >
                Ver Imóveis
              </a>
              <a
                href="#anuncie"
                className="border border-white text-white bg-transparent font-medium px-8 py-3 rounded-sm text-sm hover:bg-white/10 transition-colors duration-300"
              >
                Anunciar Imóvel
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
