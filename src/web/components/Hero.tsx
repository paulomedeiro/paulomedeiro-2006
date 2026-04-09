import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { ParticleCanvas } from "./ParticleCanvas";
import { DashboardMockup } from "./DashboardMockup";
import { LiveBadge } from "./LiveBadge";

const tickers = [
  "Inteligência Eleitoral",
  "Monitoramento em Tempo Real",
  "Análise Preditiva",
  "Combate a Fake News",
  "IPER Diário",
  "Coordenação de Campanha",
  "Jurídico Eleitoral",
  "Redes Sociais",
  "Pesquisas Integradas",
  "Inteligência Territorial",
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-grid">
      {/* Particles */}
      <ParticleCanvas />

      {/* Radial glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00c6ff]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#0078d4]/8 blur-[100px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 w-full">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider">
              <LiveBadge />
              <span>Plataforma de inteligência eleitoral com IA</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center text-5xl md:text-7xl font-['Syne'] font-800 leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-white">Vença a eleição</span>
            <br />
            <span className="gradient-text text-glow">antes do adversário</span>
            <br />
            <span className="text-white">perceber que perdeu.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-center text-[#4a7a9b] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Monitoramento contínuo, análise preditiva e coordenação em tempo real, tudo em uma única plataforma. 
            <strong className="text-[#e8f4ff]"> Pare de improvisar. Comece a comandar.</strong>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <a
              href="#precos"
              className="btn-primary glow-cyan px-8 py-4 rounded-lg text-base flex items-center justify-center gap-2 group"
            >
              Quero Acesso à Plataforma
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#demo"
              className="btn-outline px-8 py-4 rounded-lg text-base flex items-center justify-center gap-2"
            >
              <Play size={16} />
              Ver Demo de 2 Min
            </a>
          </motion.div>

          {/* Social proof numbers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 max-w-xl mx-auto gap-8 mb-24 text-center"
          >
            {[
              { value: "+7 mil", label: "Eleições monitoradas", suffix: "" },
              { value: "+711", label: "Variáveis analisadas", suffix: "" },
              { value: "Real", label: "Dados em tempo", suffix: "" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-['Syne'] font-bold text-[#00c6ff]">{s.value}</div>
                <div className="text-[11px] text-[#4a7a9b] mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Dashboard mockup */}
          <DashboardMockup />
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 border-t border-[#0d1f35] bg-[#050c17]/80 py-3 overflow-hidden">
        <div className="ticker-inner flex gap-12 whitespace-nowrap" style={{ width: "200%" }}>
          {[...tickers, ...tickers].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-xs font-mono text-[#4a7a9b]">
              <span className="w-1 h-1 rounded-full bg-[#00c6ff] inline-block" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
