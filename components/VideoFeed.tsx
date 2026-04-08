"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Play } from "lucide-react";

const reels = [
  {
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400",
    alt: "Apartamento com janela ampla",
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
    alt: "Cozinha moderna reformada",
  },
  {
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
    alt: "Sala de estar luminosa",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400",
    alt: "Corredor de apartamento reformado",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardFade: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function VideoFeed() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          className="text-xs uppercase tracking-[0.2em] text-brand-muted mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          no instagram
        </motion.p>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {reels.map((reel) => (
            <motion.div
              key={reel.src}
              variants={cardFade}
              className="relative aspect-[9/16] overflow-hidden rounded-sm group"
            >
              <Image
                src={reel.src}
                alt={reel.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {/* Overlay funcional — legibilidade do texto inferior */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
              {/* Ícone de play */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Play
                  size={40}
                  fill="white"
                  strokeWidth={0}
                  className="text-white opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              {/* Handle */}
              <span className="absolute bottom-3 left-3 text-white text-[12px] tracking-wide">
                @andrezaghi
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Chamada para o perfil */}
        <motion.div
          className="flex items-center justify-center gap-2.5 mt-10 text-brand-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {/* Instagram icon SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            width={17}
            height={17}
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
          <span className="text-sm">
            Acompanhe os bastidores{" "}
            <a
              href="https://instagram.com/andrezaghi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-dark hover:text-brand-accent transition-colors duration-300"
            >
              @andrezaghi
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
