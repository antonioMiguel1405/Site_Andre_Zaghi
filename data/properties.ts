import { Property } from "@/types"

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export const properties: Property[] = [
  {
    id: "jardins-01",
    title: "Cobertura Duplex com Vista Panorâmica",
    description:
      "Cobertura duplex de alto padrão nos Jardins com acabamentos importados, pé-direito duplo na sala de estar e terraço gourmet com vista privilegiada para o skyline de São Paulo. Projeto assinado por arquiteto renomado.",
    price: 4500000,
    sqm: 280,
    bedrooms: 4,
    bathrooms: 5,
    neighborhood: "Jardins",
    status: "sale",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
    ],
  },
  {
    id: "higienopolis-01",
    title: "Apartamento Clássico Reformado",
    description:
      "Apartamento em edifício icônico de Higienópolis, completamente reformado com materiais nobres. Amplas janelas com luz natural abundante, pisos em mármore e cozinha planejada com eletrodomésticos de última geração.",
    price: 3200000,
    sqm: 220,
    bedrooms: 3,
    bathrooms: 4,
    neighborhood: "Higienópolis",
    status: "sale",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=800&q=80",
    ],
  },
  {
    id: "bela-vista-01",
    title: "Loft Contemporâneo com Planta Flexível",
    description:
      "Loft de conceito aberto na Bela Vista com planta totalmente flexível, ideal para quem busca um espaço moderno e personalizável. Pé-direito alto, grandes vãos livres e infraestrutura completa para home office.",
    price: 8500,
    sqm: 150,
    bedrooms: 2,
    bathrooms: 2,
    neighborhood: "Bela Vista",
    status: "rent",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
  },
]
