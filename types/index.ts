export interface Property {
  id: string
  title: string
  description: string
  price: number
  sqm: number
  bedrooms: number
  bathrooms: number
  neighborhood: string
  images: string[]
  status: "sale" | "rent"
}
