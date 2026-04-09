import Link from "next/link"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-bg px-6 text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-brand-accent">
        pagina nao encontrada
      </p>
      <h1
        className="mb-4 text-brand-dark"
        style={{ fontSize: "clamp(48px, 10vw, 120px)", fontWeight: 300, lineHeight: 1 }}
      >
        404
      </h1>
      <p className="mb-8 max-w-md text-brand-muted">
        O imovel ou pagina que voce procura nao esta mais disponivel ou o
        endereco foi digitado incorretamente.
      </p>
      <Link
        href="/#imoveis"
        className="inline-flex items-center gap-2 rounded-sm bg-brand-accent px-8 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <Home className="size-4" />
        Ver imoveis disponiveis
      </Link>
    </div>
  )
}
