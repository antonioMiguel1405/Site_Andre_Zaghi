import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Andre Zaghi | Corretor de Imoveis de Luxo em Sao Paulo",
  description:
    "Curadoria de apartamentos com potencial de reforma em Jardins, Higienopolis, Bela Vista e Centro de Sao Paulo. Atendimento exclusivo.",
  openGraph: {
    title: "Andre Zaghi | Corretor de Imoveis de Luxo em Sao Paulo",
    description:
      "Apartamentos e coberturas de alto padrao nos melhores bairros de Sao Paulo.",
    type: "website",
    locale: "pt_BR",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  )
}
