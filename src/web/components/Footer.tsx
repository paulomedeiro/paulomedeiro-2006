export function Footer() {
  const links = {
    Plataforma: ["Visão Geral", "Módulos", "Integrações", "Como Funciona"],
    Soluções: ["Para Partidos", "Para Candidatos", "Coordenação", "Jurídico"],
    Recursos: ["Combate à Desinformação", "FAQ", "Contato"],
    Legal: ["Política de Privacidade", "Termos de Uso", "Segurança"],
  };

  return (
    <footer className="border-t border-[#0d1f35] bg-[#020408]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded bg-[#00c6ff]/20 border border-[#00c6ff]/40 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L1 5v6l7 4 7-4V5L8 1z" stroke="#00c6ff" strokeWidth="1.5" fill="none"/>
                  <circle cx="8" cy="8" r="2" fill="#00c6ff"/>
                </svg>
              </div>
              <span className="font-['Syne'] font-700 text-base text-white">
                Politi<span className="gradient-text">kos</span>
              </span>
            </div>
            <p className="text-[11px] text-[#4a7a9b] leading-relaxed">
              Inteligência eleitoral para campanhas e partidos que precisam decidir melhor, reagir mais rápido e disputar com mais precisão.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div className="text-[10px] font-mono font-bold text-[#4a7a9b] tracking-widest uppercase mb-4">
                {category}
              </div>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-[#4a7a9b] hover:text-[#00c6ff] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#0d1f35] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#4a7a9b]">
            © 2026 Politikos. Todos os direitos reservados.
          </p>
          <p className="text-[11px] text-[#4a7a9b]">
            Tecnologia aplicada à inteligência política, coordenação de campanha e proteção reputacional eleitoral.
          </p>
        </div>
      </div>
    </footer>
  );
}
