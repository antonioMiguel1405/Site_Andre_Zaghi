"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react"

import { formatCurrency } from "@/lib/utils"
import { Property } from "@/types"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import ContactForm from "@/components/ContactForm"

export default function PropertyDetailClient({
  property,
}: {
  property: Property
}) {
  const [mobileFormOpen, setMobileFormOpen] = useState(false)
  const pricePerSqm = Math.round(property.price / property.sqm)
  const isRent = property.status === "rent"

  return (
    <>
      <main className="pt-16">
        {/* Back link */}
        <div className="mx-auto max-w-7xl px-6 py-4">
          <Link
            href="/#imoveis"
            className="inline-flex items-center gap-1.5 text-sm text-brand-muted transition-colors hover:text-brand-dark"
          >
            <ArrowLeft className="size-4" />
            Voltar para imoveis
          </Link>
        </div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-7xl px-6"
        >
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent className="ml-0">
              {property.images.map((src, index) => (
                <CarouselItem key={index} className="pl-0">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg md:aspect-[21/9]">
                    <Image
                      src={src}
                      alt={`${property.title} — foto ${index + 1}`}
                      fill
                      sizes="100vw"
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 size-10 border-0 bg-white/90 shadow-md backdrop-blur-sm" />
            <CarouselNext className="right-4 size-10 border-0 bg-white/90 shadow-md backdrop-blur-sm" />
          </Carousel>

          {/* Thumbnail strip */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {property.images.map((src, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] overflow-hidden rounded"
              >
                <Image
                  src={src}
                  alt={`Miniatura ${index + 1}`}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Content + Sidebar */}
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            {/* Left — Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Header */}
              <div className="mb-6">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <Badge variant={property.status}>
                    {isRent ? "Locacao" : "Venda"}
                  </Badge>
                  <span className="flex items-center gap-1 text-sm text-brand-muted">
                    <MapPin className="size-3.5" />
                    {property.neighborhood}
                  </span>
                </div>

                <h1
                  className="mb-2 text-brand-dark"
                  style={{
                    fontSize: "clamp(28px, 3.5vw, 42px)",
                    fontWeight: 300,
                    lineHeight: 1.2,
                  }}
                >
                  {property.title}
                </h1>

                <p className="text-3xl font-bold tracking-tight text-brand-dark">
                  {formatCurrency(property.price)}
                  {isRent && (
                    <span className="text-base font-normal text-brand-muted">
                      {" "}
                      /mes
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-brand-muted">
                  {formatCurrency(pricePerSqm)}/m²
                </p>
              </div>

              {/* Specs grid */}
              <div className="mb-8 grid grid-cols-3 gap-4 border-y border-brand-dark/10 py-6">
                <div className="text-center">
                  <BedDouble className="mx-auto mb-1.5 size-5 text-brand-accent" />
                  <p className="text-lg font-medium text-brand-dark">
                    {property.bedrooms}
                  </p>
                  <p className="text-xs text-brand-muted">Quartos</p>
                </div>
                <div className="text-center">
                  <Bath className="mx-auto mb-1.5 size-5 text-brand-accent" />
                  <p className="text-lg font-medium text-brand-dark">
                    {property.bathrooms}
                  </p>
                  <p className="text-xs text-brand-muted">Banheiros</p>
                </div>
                <div className="text-center">
                  <Maximize className="mx-auto mb-1.5 size-5 text-brand-accent" />
                  <p className="text-lg font-medium text-brand-dark">
                    {property.sqm} m²
                  </p>
                  <p className="text-xs text-brand-muted">Area total</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="mb-4 text-lg font-medium text-brand-dark">
                  Sobre o imovel
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-brand-muted">
                  {property.description}
                </p>
              </div>
            </motion.div>

            {/* Right — Sticky Sidebar (desktop) */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="sticky top-24 rounded-lg border border-brand-dark/10 bg-white p-6 shadow-sm">
                <h3 className="mb-1 text-lg font-medium text-brand-dark">
                  Solicitar informacoes
                </h3>
                <p className="mb-5 text-sm text-brand-muted">
                  Preencha o formulario e retornaremos em breve.
                </p>
                <ContactForm
                  propertyTitle={property.title}
                  propertyId={property.id}
                />
              </div>
            </motion.aside>
          </div>
        </div>
      </main>

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-dark/10 bg-white p-4 shadow-lg lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-brand-dark">
              {formatCurrency(property.price)}
              {isRent && (
                <span className="text-xs font-normal text-brand-muted">
                  /mes
                </span>
              )}
            </p>
            <p className="text-xs text-brand-muted">
              {formatCurrency(pricePerSqm)}/m²
            </p>
          </div>
          <button
            onClick={() => setMobileFormOpen(true)}
            className="flex items-center gap-2 rounded-sm bg-brand-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-4" />
            Tenho interesse
          </button>
        </div>
      </div>

      {/* Mobile form overlay */}
      {mobileFormOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/50 lg:hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium text-brand-dark">
                Solicitar informacoes
              </h3>
              <button
                onClick={() => setMobileFormOpen(false)}
                className="text-brand-muted transition-colors hover:text-brand-dark"
              >
                <X className="size-5" />
              </button>
            </div>
            <ContactForm
              propertyTitle={property.title}
              propertyId={property.id}
            />
          </motion.div>
        </div>
      )}

      {/* Spacer so WhatsApp button doesn't overlap mobile bar */}
      <div className="h-20 lg:hidden" />
    </>
  )
}
