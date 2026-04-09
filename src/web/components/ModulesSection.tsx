import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  BarChart3, Share2, TrendingUp, Tv, AlertTriangle,
  Scale, Map, Users
} from "lucide-react";
import { LiveBadge } from "./LiveBadge";

const modules = [
  {
    icon: BarChart3,
    num: "01",
    title: "Pesquisas",
    tag: "INTEGRADO",
    tagColor: "#00c6ff",
    headline: "Visão nacional de tendências eleitorais",
    desc: "Integração com AtlasIntel, Quaest e Paraná Pesquisas. Leitura contínua de intenção de voto, tendências por município e movimentos de cenário — sem depender de relatórios semanais.",
    items: ["Painel consolidado de pesquisas", "Alertas de variação de tendência", "Comparação histórica por território"],
  },
  {
    icon: Share2,
    num: "02",
    title: "Redes Sociais",
    tag: "LIVE",
    tagColor: "#ff4757",
    headline: "Monitoramento de candidatos em todo o Brasil",
    desc: "Rastreamento de presença digital, engajamento, crescimento e comportamento narrativo de adversários. Você sabe o que eles fazem antes que o público perceba.",
    items: ["Análise de desempenho por plataforma", "Detecção de campanhas coordenadas", "Ranking competitivo digital"],
  },
  {
    icon: TrendingUp,
    num: "03",
    title: "Análise Preditiva",
    tag: "IA",
    tagColor: "#f5a623",
    headline: "Cenários em tempo real com IA própria",
    desc: "Modelos que transformam dados dispersos em orientação prática. Antecipe movimentos, identifique vulnerabilidades e tome decisões antes do adversário.",
    items: ["Projeção de cenários eleitorais", "Scoring de risco por território", "Recomendações estratégicas automáticas"],
  },
  {
    icon: Tv,
    num: "04",
    title: "Mídia",
    tag: "INTEGRADO",
    tagColor: "#00c6ff",
    headline: "Portais, rádios e TVs em uma só leitura",
    desc: "Monitoramento narrativo de mídia tradicional. Saiba o que está sendo dito, onde está repercutindo e como isso afeta a percepção da campanha.",
    items: ["Monitoramento de portais nacionais/regionais", "Identificação de riscos reputacionais", "Oportunidades de posicionamento"],
  },
  {
    icon: AlertTriangle,
    num: "05",
    title: "Fake News",
    tag: "LIVE",
    tagColor: "#ff4757",
    headline: "Detecção imediata. Resposta antes do dano.",
    desc: "Identificação em tempo real de desinformação contra a campanha. Activação automática do protocolo de resposta estratégica e jurídica.",
    items: ["Detecção automática de narrativas falsas", "Estimativa de alcance e impacto", "Protocolo de contenção integrado"],
  },
  {
    icon: Scale,
    num: "06",
    title: "Jurídico Eleitoral",
    tag: "INTEGRADO",
    tagColor: "#00c6ff",
    headline: "Da detecção à petição em minutos",
    desc: "Integração com o Pardal. Suporte à produção de petições para derrubada de conteúdos, perfis e sites nocivos. Reação processual acelerada.",
    items: ["Integração com Pardal/TSE", "Geração de petições assistida", "Histórico de incidentes jurídicos"],
  },
  {
    icon: Map,
    num: "07",
    title: "IPER",
    tag: "IA",
    tagColor: "#f5a623",
    headline: "Índice de Potencial Eleitoral Regional",
    desc: "Calculado diariamente com base em histórico eleitoral, redes, mídia, militância, alianças e recursos. O termômetro mais preciso da sua campanha.",
    items: ["Score diário por candidato/partido", "Análise por município e região", "Comparativo com ciclos anteriores"],
  },
  {
    icon: Users,
    num: "08",
    title: "Coordenação",
    tag: "NOVO",
    tagColor: "#f5a623",
    headline: "Toda a campanha sincronizada em uma direção",
    desc: "Candidato, partido, comunicação, jurídico e militância operando com a mesma base analítica e os mesmos objetivos. Fim das equipes desconectadas.",
    items: ["Briefings automáticos por área", "Alertas e prioridades centralizadas", "Histórico de decisões e ações"],
  },
];

export function ModulesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="modulos" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0078d4]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            MÓDULOS
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            Uma plataforma.<br />
            <span className="gradient-text">Oito frentes de guerra.</span>
          </h2>
          <p className="text-[#4a7a9b] text-lg max-w-xl mx-auto">
            Do monitoramento à coordenação. Tudo integrado e em tempo real.
          </p>
        </motion.div>

        {/* Module tabs + detail */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: list */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {modules.map((m, i) => (
              <motion.button
                key={m.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.04 }}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg text-left transition-all ${
                  active === i
                    ? "glass border border-[#00c6ff]/25 bg-[#00c6ff]/5"
                    : "border border-transparent hover:border-[#0d1f35] hover:bg-[#080f1a]"
                }`}
              >
                <span className="text-xs font-mono text-[#4a7a9b] w-5 shrink-0">{m.num}</span>
                <m.icon
                  size={16}
                  className={active === i ? "text-[#00c6ff]" : "text-[#4a7a9b]"}
                />
                <span
                  className={`text-sm font-['Syne'] font-semibold ${
                    active === i ? "text-[#e8f4ff]" : "text-[#4a7a9b]"
                  }`}
                >
                  {m.title}
                </span>
                {active === i && (
                  <span
                    className="ml-auto text-[9px] font-mono font-bold px-2 py-0.5 rounded"
                    style={{
                      color: modules[active].tagColor,
                      background: `${modules[active].tagColor}15`,
                      border: `1px solid ${modules[active].tagColor}30`,
                    }}
                  >
                    {modules[active].tag}
                  </span>
                )}
              </motion.button>
            ))}
          </div>

          {/* Right: detail */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-3 glass rounded-xl p-8 border border-[#0d1f35] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${modules[active].tagColor}15`,
                    border: `1px solid ${modules[active].tagColor}30`,
                  }}
                >
                  {(() => {
                    const Icon = modules[active].icon;
                    return <Icon size={24} style={{ color: modules[active].tagColor }} />;
                  })()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#4a7a9b]">{modules[active].num}</span>
                    <span
                      className="text-[9px] font-mono font-bold px-2 py-0.5 rounded"
                      style={{
                        color: modules[active].tagColor,
                        background: `${modules[active].tagColor}15`,
                        border: `1px solid ${modules[active].tagColor}30`,
                      }}
                    >
                      {modules[active].tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-['Syne'] font-bold text-white">{modules[active].title}</h3>
                </div>
              </div>

              <p className="text-[#00c6ff] font-['Syne'] font-semibold text-lg mb-3 leading-snug">
                {modules[active].headline}
              </p>
              <p className="text-[#4a7a9b] text-sm leading-relaxed mb-6">
                {modules[active].desc}
              </p>

              <div className="flex flex-col gap-2">
                {modules[active].items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: modules[active].tagColor }}
                    />
                    <span className="text-sm text-[#e8f4ff]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0d1f35]">
              <a href="#precos" className="btn-primary px-6 py-3 rounded-lg text-sm inline-flex items-center gap-2">
                Acessar este módulo →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
