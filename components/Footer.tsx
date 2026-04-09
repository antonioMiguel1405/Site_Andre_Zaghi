import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-dark">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-14 grid gap-12 text-center md:grid-cols-3 md:text-left">
          {/* Identity */}
          <div>
            <Link
              href="/"
              className="mb-3 inline-block tracking-wide text-white"
              style={{ fontSize: 18, fontWeight: 300 }}
            >
              André Zaghi
            </Link>
            <p className="text-sm leading-relaxed text-brand-muted">
              Curadoria de oportunidades em SP
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Link
              href="/#imoveis"
              className="text-sm text-brand-muted transition-colors duration-300 hover:text-white"
            >
              Imóveis
            </Link>
            <Link
              href="/#anuncie"
              className="text-sm text-brand-muted transition-colors duration-300 hover:text-white"
            >
              Anuncie Comigo
            </Link>
            <a
              href="https://instagram.com/andrezaghi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-muted transition-colors duration-300 hover:text-white"
            >
              Instagram
            </a>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <p className="text-[13px] text-brand-muted">CRECI: 000000-F</p>
            <p className="text-[13px] text-brand-muted">
              CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-[13px] text-brand-muted md:text-left">
            &copy; {new Date().getFullYear()} André Zaghi Corretor de Imóveis
          </p>
        </div>
      </div>
    </footer>
  )
}
