import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { properties, getPropertyById } from "@/data/properties"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"
import PropertyDetailClient from "@/components/PropertyDetailClient"

type Props = { params: { id: string } }

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }))
}

export function generateMetadata({ params }: Props): Metadata {
  const property = getPropertyById(params.id)
  if (!property) return { title: "Imovel nao encontrado" }

  const price = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(property.price)

  return {
    title: `${property.title} — ${property.neighborhood} | Andre Zaghi`,
    description: `${property.description.slice(0, 155)}...`,
    openGraph: {
      title: `${property.title} — ${price}`,
      description: property.description,
      images: [{ url: property.images[0], width: 800, height: 600 }],
      type: "website",
      locale: "pt_BR",
    },
  }
}

export default function PropertyPage({ params }: Props) {
  const property = getPropertyById(params.id)
  if (!property) notFound()

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar alwaysSolid />
      <PropertyDetailClient property={property} />
      <Footer />
      <WhatsAppButton propertyTitle={property.title} />
    </div>
  )
}
