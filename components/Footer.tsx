export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Três colunas */}
        <div className="grid md:grid-cols-3 gap-12 mb-14 text-center md:text-left">

          {/* Coluna 1 — Identidade */}
          <div>
            <p
              className="text-white tracking-wide mb-3"
              style={{ fontSize: 18, fontWeight: 300 }}
            >
              André Zaghi
            </p>
            <p className="text-brand-muted text-sm leading-relaxed">
              Curadoria de oportunidades em SP
            </p>
          </div>

          {/* Coluna 2 — Navegação */}
          <div className="flex flex-col gap-3 items-center md:items-start">
            <a
              href="#imoveis"
              className="text-brand-muted text-sm hover:text-white transition-colors duration-300"
            >
              Imóveis
            </a>
            <a
              href="#anuncie"
              className="text-brand-muted text-sm hover:text-white transition-colors duration-300"
            >
              Anuncie Comigo
            </a>
            <a
              href="https://instagram.com/andrezaghi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-muted text-sm hover:text-white transition-colors duration-300"
            >
              Instagram
            </a>
          </div>

          {/* Coluna 3 — Legal */}
          <div className="flex flex-col gap-2 items-center md:items-start">
            <p className="text-brand-muted text-[13px]">CRECI: 000000-F</p>
            <p className="text-brand-muted text-[13px]">
              CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>

        {/* Linha final */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-brand-muted text-[13px] text-center md:text-left">
            © 2025 André Zaghi Corretor de Imóveis
          </p>
        </div>
      </div>
    </footer>
  );
}
