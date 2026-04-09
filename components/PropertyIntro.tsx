"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { properties } from "@/data/properties"
import { PropertyCard } from "@/components/PropertyCard"
import PropertyFilter, {
  type Filters,
  defaultFilters,
  hasActiveFilters,
} from "@/components/PropertyFilter"

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export default function PropertyIntro() {
  const [filters, setFilters] = useState<Filters>(defaultFilters)

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.neighborhood && p.neighborhood !== filters.neighborhood)
        return false
      if (filters.priceMin > 0 && p.price < filters.priceMin) return false
      if (filters.priceMax > 0 && p.price > filters.priceMax) return false
      if (filters.sqmMin > 0 && p.sqm < filters.sqmMin) return false
      if (filters.sqmMax > 0 && p.sqm > filters.sqmMax) return false
      return true
    })
  }, [filters])

  return (
    <section id="imoveis" className="bg-brand-bg py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="border-y border-brand-dark/10 py-10 md:py-14"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 text-xs uppercase tracking-[0.2em] text-brand-accent"
          >
            em curadoria
          </motion.p>

          <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:items-end">
            <motion.h2
              variants={fadeUp}
              className="max-w-3xl leading-tight text-brand-dark"
              style={{ fontSize: "clamp(30px, 4vw, 52px)", fontWeight: 300 }}
            >
              Apartamentos com potencial de reforma, escolhidos pelo que o
              mercado ainda nao viu.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="max-w-xl leading-relaxed text-brand-muted"
            >
              A leitura passa por planta, edificio, rua e margem de
              valorizacao. Jardins, Higienopolis, Bela Vista e Centro entram
              aqui quando existe oportunidade real, nao apenas metragem.
            </motion.p>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mt-10">
          <PropertyFilter
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(defaultFilters)}
          />
        </div>

        {/* Property Grid with animations */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && hasActiveFilters(filters) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <p className="text-lg text-brand-muted">
              Nenhum imovel encontrado com os filtros selecionados.
            </p>
            <button
              onClick={() => setFilters(defaultFilters)}
              className="mt-3 text-sm text-brand-accent transition-opacity hover:opacity-80"
            >
              Limpar filtros
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
