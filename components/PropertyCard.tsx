"use client"

import Image from "next/image"
import Link from "next/link"
import { BedDouble, Bath, Maximize } from "lucide-react"

import { formatCurrency } from "@/lib/utils"
import { Property } from "@/types"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"

export function PropertyCard({ property }: { property: Property }) {
  const pricePerSqm = Math.round(property.price / property.sqm)
  const isRent = property.status === "rent"

  return (
    <Card className="group/property overflow-hidden border-0 bg-white p-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
      {/* Image Carousel */}
      <div className="relative">
        <Carousel className="w-full" opts={{ loop: true }}>
          <CarouselContent className="ml-0">
            {property.images.map((src, index) => (
              <CarouselItem key={index} className="pl-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={src}
                    alt={`${property.title} — foto ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover/property:scale-105"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-3 size-8 border-0 bg-white/80 opacity-0 backdrop-blur-sm transition-opacity group-hover/property:opacity-100" />
          <CarouselNext className="right-3 size-8 border-0 bg-white/80 opacity-0 backdrop-blur-sm transition-opacity group-hover/property:opacity-100" />
        </Carousel>

        {/* Status Badge */}
        <div className="absolute left-3 top-3 z-10">
          <Badge variant={property.status}>
            {isRent ? "Locacao" : "Venda"}
          </Badge>
        </div>
      </div>

      {/* Content — linked to detail page */}
      <Link href={`/properties/${property.id}`} className="block">
        <CardHeader className="gap-1 px-5 pb-0 pt-4">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-muted">
            {property.neighborhood}
          </p>
          <CardTitle className="line-clamp-1 text-lg font-semibold tracking-tight text-brand-dark">
            {property.title}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-sm leading-relaxed text-brand-muted">
            {property.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-5 pb-5 pt-3">
          {/* Price */}
          <div className="mb-4">
            <p className="text-2xl font-bold tracking-tight text-brand-dark">
              {formatCurrency(property.price)}
              {isRent && (
                <span className="text-sm font-normal text-brand-muted">
                  /mes
                </span>
              )}
            </p>
            <p className="text-xs text-brand-muted">
              {formatCurrency(pricePerSqm)}/m²
            </p>
          </div>

          {/* Specs */}
          <div className="flex items-center gap-4 border-t border-brand-dark/10 pt-4 text-sm text-brand-muted">
            <div className="flex items-center gap-1.5">
              <BedDouble className="size-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="size-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize className="size-4" />
              <span>{property.sqm} m²</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
