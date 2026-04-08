# CLAUDE.md — Dev B (Setup & Infra)

## Visão geral do papel

Dev B é responsável pela fundação técnica do projeto: repositório, deploy, dados e qualidade. O Dev A depende desta base para trabalhar com componentes visuais. Entregue a estrutura antes de qualquer outra coisa.

---

## Sempre analise o estado de repositório do GitHub e leve em conta todas as escolhas feitas antes de produzir qualquer saida

## Stack

- **Framework:** Next.js 14 com App Router
- **Linguagem:** TypeScript (strict mode)
- **UI:** Shadcn/UI (Card, Carousel)
- **Deploy:** Vercel (preview automático a cada push)
- **Fontes de imagem:** Unsplash (fotos reais de apartamentos reformados em SP)

---

## Estrutura de pastas

```
/
├── app/
│   └── page.tsx
├── components/
│   └── PropertyCard.tsx
├── data/
│   └── properties.ts
├── types/
│   └── index.ts
└── public/
```

---

## Dados mock — properties.ts

Três imóveis, cada um com array de 4 fotos.

```ts
export type Property = {
  id: string
  name: string
  neighborhood: string
  pricePerSqm: number
  status: 'Oportunidade' | 'Pé direito alto' | 'Planta flexível'
  images: string[]
  description: string
}

export const properties: Property[] = [
  {
    id: 'jardins-01',
    neighborhood: 'Jardins',
    pricePerSqm: 18000,
    status: 'Pé direito alto',
    images: [/* 4 URLs do Unsplash */],
    // ...
  },
  {
    id: 'higienopolis-01',
    neighborhood: 'Higienópolis',
    pricePerSqm: 14000,
    status: 'Oportunidade',
    images: [/* 4 URLs do Unsplash */],
    // ...
  },
  {
    id: 'bela-vista-01',
    neighborhood: 'Bela Vista',
    pricePerSqm: 14000,
    status: 'Planta flexível',
    images: [/* 4 URLs do Unsplash */],
    // ...
  },
]
```

---

## PropertyCard.tsx — requisitos

- Shadcn `Card` como wrapper
- Shadcn `Carousel` para as 4 fotos (mini-carousel interno)
- Badge de status visível no card
- Exibir bairro e preço/m²
- Responsivo no mobile — **testar no Safari iOS antes de mergear**

---

## Vercel

- Deploy automático configurado na branch `main`
- Link de preview ativo e compartilhável após cada push
- Domínio limpo final: `andrezaghi.vercel.app` (ou similar)

---

## QA — critérios obrigatórios antes da entrega

| Checklist | Meta |
|-----------|------|
| Safari iOS — carousel e animações | Sem quebras visíveis |
| Lighthouse Performance | ≥ 80 |
| Lighthouse Acessibilidade | ≥ 90 |
| Domínio limpo na Vercel | Configurado |

---

## Critério de entrega final

> Abrir o link no celular de alguém que nunca viu o projeto.
> Se essa pessoa entender que é um corretor de apartamentos de luxo em SP **em menos de 10 segundos**, está pronto.

---
