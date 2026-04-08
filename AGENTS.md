# Projeto: Site André Zaghi — MVP Visual (2 dias)

## Contexto do Projeto

Estamos construindo um MVP visual de alta performance para o corretor
André Zaghi. O objetivo NÃO é funcionalidade completa — é impressionar
visualmente o cliente em 2 dias para fechar o contrato.

André é um jovem corretor vindo do interior de SP que se posiciona como
"garimpeiro" de apartamentos para reforma em bairros nobres de São Paulo
(Jardins, Higienópolis, Bela Vista e Centro). O site deve equilibrar
proximidade/autenticidade com a sofisticação do mercado de luxo paulistano.

---

## Minha Função (Dev A)

Sou o Dev A. Minhas responsabilidades são:
- Hero Section + Navbar
- VideoFeed Section (simulação de Reels)
- About Section
- AnuncieCTA Section
- Footer
- Animações globais com Framer Motion
- Polish visual final

O Dev B (meu sócio, trabalhando em paralelo) cuida de:
- Setup do repositório e Vercel
- PropertyCard com mini-carousel interno (core feature)
- Dados mock dos imóveis
- QA mobile e conteúdo real

**Importante:** não preciso me preocupar com o setup inicial do projeto
(Next.js, Tailwind, dependências) — o Dev B já fez isso. Meu trabalho
começa diretamente na construção dos componentes visuais.

---

## Stack Obrigatória

- Next.js 14+ com App Router
- TypeScript
- Tailwind CSS (já configurado com tokens de marca)
- Shadcn/UI (Carousel, Card, Form já instalados)
- Framer Motion para animações
- Google Fonts: DM Sans

---

## Tokens de Marca (Tailwind)

Já estão configurados no tailwind.config.ts:

```
cores:
  brand-bg: #F9F7F4        (off-white, fundo principal)
  brand-dark: #1A1A1A      (quase preto, textos principais)
  brand-accent: #C9A96E    (dourado quente, CTAs e destaques)
  brand-muted: #6B6B6B     (cinza, textos secundários)

tipografia:
  font-sans: 'DM Sans'
  peso headline: 300 (light)
  peso body: 400 (regular)
  peso CTA: 500 (medium)
  NUNCA usar peso 700 ou bold em headlines
```

---

## Referências Visuais Obrigatórias

Mesclar esses três conceitos:

1. **Henry Imóveis** — objetividade, foco em "bom negócio" e curadoria
2. **Maramores** — dinamismo visual, marca pessoal forte, estética de
   redes sociais
3. **Axpe / Pilar** — minimalismo, espaço em branco generoso, tipografia
   elegante, ZERO cara de portal imobiliário

---

## Estrutura de Arquivos a Criar

```
app/
  page.tsx              (importa todos os componentes em sequência)
  layout.tsx            (fonte DM Sans, metadata)
components/
  Navbar.tsx
  Hero.tsx
  VideoFeed.tsx
  About.tsx
  AnuncieCTA.tsx
  Footer.tsx
  WhatsAppButton.tsx    (botão flutuante)
```

---

## Especificações de Cada Componente

### Navbar.tsx
- Fixed no topo, z-index alto
- Inicialmente transparente, transição para branco
  com sombra suave (shadow-sm) ao fazer scroll (usar useScrollY do
  Framer Motion ou evento scroll nativo)
- Esquerda: wordmark "André Zaghi" em DM Sans light (300), tamanho 18px
- Direita desktop: links ghost "Imóveis" e "Anuncie Comigo" + botão
  "Agendar Visita" com fundo brand-accent
- Mobile: hamburguer simples, menu lateral ou dropdown
- Sem bordas pesadas, sem sombras exageradas

### Hero.tsx
- Altura: 100vh
- Imagem de fundo full-bleed de apartamento reformado de luxo.
  Usar esta URL do Unsplash:
  https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600
- Overlay escuro sobre a imagem: rgba(0,0,0,0.45)
- Conteúdo centralizado verticalmente, alinhado à esquerda
  (max-width container)
- H1 (DM Sans 300, 72px desktop / 40px mobile, cor branca):
  "O olhar do interior nos melhores m² de SP."
- Parágrafo (DM Sans 400, 18px, cor branca 80% opacidade):
  "Curadoria de apartamentos com potencial de reforma em Jardins,
  Higienópolis, Bela Vista e Centro."
- Dois botões lado a lado:
  - Primário: fundo brand-accent, texto branco, "Ver Imóveis"
  - Secundário: borda branca, texto branco, fundo transparente,
    "Anunciar Imóvel"
- Animação de entrada: fade + slide up (y: 30 → 0) com Framer Motion,
  stagger de 0.15s entre headline, parágrafo e botões

### VideoFeed.tsx
- Título da seção (pequeno, uppercase, letter-spacing, brand-muted):
  "no instagram"
- Grid 2 colunas no mobile, 4 colunas no desktop
- 4 cards verticais simulando Reels (aspect-ratio 9/16)
- Cada card:
  - Imagem de fundo (usar fotos do Unsplash de apartamentos/construção)
  - Overlay gradiente escuro na parte inferior
  - Ícone de play centralizado (branco, 40px)
  - No hover: overlay levemente mais escuro + scale(1.02) suave
  - Canto inferior esquerdo: "@andrezaghi" em branco, 12px
- Abaixo do grid: texto centralizado "Acompanhe os bastidores"
  com ícone do Instagram + handle "@andrezaghi"
- Animação: cards entram com fade + stagger ao scroll
  (usar whileInView do Framer Motion)

Fotos sugeridas para os 4 cards (Unsplash):
  https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400
  https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400
  https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400
  https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400

### About.tsx
- Layout dois colunas no desktop (foto esquerda, texto direita)
  Uma coluna no mobile (texto abaixo da foto)
- Foto: placeholder quadrado com aspect-ratio 1/1, rounded-lg,
  usar https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600
  (homem profissional, jovem)
- Texto direita:
  - Pequena label acima (uppercase, brand-accent): "sobre o André"
  - Headline (DM Sans 300, 42px): "Curadoria é o que separa um bom
    negócio de um ótimo negócio."
  - Dois parágrafos curtos sobre especialização em reforma,
    conhecimento dos bairros, olhar diferenciado vindo do interior
- Três stat cards abaixo do texto (flex row):
  - "R$ 2M+" / "em intermediações"
  - "4 bairros" / "mapeados e analisados"
  - "48h" / "tempo médio de resposta"
  - Cada stat: número grande (brand-accent, 32px) + label pequena
    (brand-muted, 13px)

### AnuncieCTA.tsx
- Fundo: brand-dark (#1A1A1A), texto branco
- Padding vertical generoso (py-24)
- Layout centralizado, max-width menor (max-w-2xl)
- Headline (DM Sans 300, 48px, branco):
  "Seu imóvel vendido mais rápido e pelo preço certo."
- Parágrafo (brand-muted em versão clara, ~#9A9A9A):
  "Atendo proprietários que buscam agilidade e transparência.
  Sem burocracia, sem enrolação."
- Formulário inline (três campos em coluna, sem Shadcn Form por ora,
  apenas inputs estilizados no Tailwind):
  - Input: Nome completo
  - Input: WhatsApp (com placeholder: "(11) 99999-9999")
  - Input: Tipo de imóvel (placeholder: "Ex: Apartamento, 3 quartos,
    Jardins")
  - Botão "Quero Anunciar" (fundo brand-accent, largura total)
- Texto abaixo do botão (12px, muted): "Respondo em até 2 horas
  em dias úteis."
- Os inputs devem ter: fundo transparente, borda branca 30% opacidade,
  texto branco, placeholder branco 50% opacidade, focus com borda
  brand-accent

### Footer.tsx
- Fundo: brand-dark, separado da seção anterior por 1px border-top
  (branco 10% opacidade)
- Três colunas no desktop:
  - Esquerda: wordmark "André Zaghi" + tagline pequena
    "Curadoria de oportunidades em SP"
  - Centro: links de navegação (Imóveis, Anuncie Comigo, Instagram)
  - Direita: informações legais em 13px, brand-muted:
    CRECI: [000000-F]  ← placeholder
    CNPJ: [00.000.000/0001-00]  ← placeholder
- Linha final: "© 2025 André Zaghi Corretor de Imóveis"
- Mobile: tudo empilhado, centralizado

### WhatsAppButton.tsx
- Posição: fixed, bottom-6, right-6, z-50
- Círculo verde (#25D366), 56px x 56px, rounded-full
- Ícone SVG do WhatsApp (branco, 28px)
- Animação de pulse suave (CSS animation, não Framer Motion)
  usando ring verde com opacity decrescente
- Ao clicar: abrir
  `https://wa.me/5511999999999?text=Olá André, vim pelo site e
  gostaria de saber mais sobre os imóveis.`
  (número placeholder por enquanto)
- No hover: scale(1.1) com transition suave

---

## Regras Visuais Globais

- Espaçamento entre seções: py-20 a py-28 (nunca menos que py-16)
- Nunca usar font-bold em headlines, sempre font-light (300)
- Sombras: apenas shadow-sm ou shadow-md, nunca shadow-xl decorativo
- Bordas: máximo 0.5px, cor brand-muted com opacidade
- Imagens: sempre com object-cover, sem distorção
- Cores de texto em fundo claro: brand-dark (#1A1A1A)
- Cores de texto em fundo escuro: branco ou #E5E5E5
- brand-accent (#C9A96E) APENAS em: CTAs, números de destaque,
  labels de seção. Nunca como fundo de seções inteiras.
- Zero gradientes decorativos
- Transições: sempre 0.3s ease, nunca instantâneas

---

## Animações com Framer Motion

Padrão para todas as seções (whileInView):
```tsx
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

// Uso:
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-80px' }}
>
```

Stagger para listas de cards:
```tsx
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
}
```

---

## page.tsx — Ordem das Seções

```tsx
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import VideoFeed from '@/components/VideoFeed'
// PropertyGrid vem aqui (Dev B entrega esse componente)
import About from '@/components/About'
import AnuncieCTA from '@/components/AnuncieCTA'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main className="bg-brand-bg">
      <Navbar />
      <Hero />
      <VideoFeed />
      {/* <PropertyGrid /> — aguardar Dev B */}
      <About />
      <AnuncieCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
```

---

## O que NÃO fazer nesse MVP

- Não implementar backend ou envio real de formulário
- Não integrar API do Instagram (usar placeholders visuais)
- Não criar página de detalhe de imóvel
- Não implementar filtro ou busca
- Não usar imagens pesadas sem otimização (preferir Unsplash com ?w=800)
- Não usar font-weight 700 em nenhum lugar
- Não colocar mais de 2 cores de destaque em qualquer seção

---

## Critério de Sucesso

Quando terminar, abrir no celular e mostrar para alguém que não viu o
projeto. Se essa pessoa entender em menos de 10 segundos que é um
corretor de apartamentos de luxo em SP, o trabalho está feito.
