import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, ArrowRight, Zap } from "lucide-react";

const plans = [
  {
    id: "candidato",
    name: "Candidato",
    tag: null,
    price: "Sob Consulta",
    priceNote: "A partir de R$ 2.900/mês",
    period: "por candidatura",
    desc: "Para candidatos que precisam de inteligência, proteção reputacional e vantagem competitiva.",
    features: [
      "Dashboard pessoal de campanha",
      "IPER diário do candidato",
      "Monitoramento de redes sociais",
      "Alertas de fake news",
      "Relatórios de pesquisa integrada",
      "Análise de território eleitoral",
      "Suporte estratégico via plataforma",
    ],
    cta: "Solicitar Proposta",
    ctaStyle: "outline",
    color: "#0078d4",
  },
  {
    id: "campanha",
    name: "Campanha Pro",
    tag: "MAIS POPULAR",
    price: "Sob Consulta",
    priceNote: "A partir de R$ 9.900/mês",
    period: "por campanha",
    desc: "Plataforma completa para campanhas profissionais que precisam de todas as frentes cobertas.",
    features: [
      "Tudo do plano Candidato",
      "Coordenação de múltiplas frentes",
      "Monitoramento de adversários",
      "Módulo jurídico eleitoral + Pardal",
      "Inteligência territorial completa",
      "Análise preditiva de cenários",
      "Briefings automáticos por área",
      "Suporte dedicado 24/7 em campanha",
    ],
    cta: "Quero esta Plataforma",
    ctaStyle: "primary",
    color: "#00c6ff",
  },
  {
    id: "partido",
    name: "Partido",
    tag: null,
    price: "Sob Consulta",
    priceNote: "Plano personalizado",
    period: "por ciclo eleitoral",
    desc: "Para partidos que precisam gerenciar múltiplas candidaturas com visão consolidada.",
    features: [
      "Tudo do plano Campanha Pro",
      "Multi-candidaturas centralizadas",
      "Visão consolidada por estado/município",
      "Inteligência partidária nacional",
      "Dashboard de liderança do partido",
      "API e integrações personalizadas",
      "Contrato de exclusividade regional",
    ],
    cta: "Falar com Especialista",
    ctaStyle: "outline",
    color: "#f5a623",
  },
];

const guarantees = [
  "Onboarding em 48h",
  "Suporte em campanhas",
  "Dados seguros e confidenciais",
  "Sem compartilhamento com adversários",
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="precos" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00c6ff]/4 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            PLANOS
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            Inteligência eleitoral<br />
            <span className="gradient-text">no nível certo para você</span>
          </h2>
          <p className="text-[#4a7a9b] text-lg max-w-xl mx-auto">
            Sem contratos longos de setup. Acesso rápido. Suporte real durante a campanha.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative glass rounded-xl p-7 flex flex-col border transition-all duration-300 ${
                plan.tag
                  ? "border-[#00c6ff]/30 shadow-lg shadow-[#00c6ff]/5"
                  : "border-[#0d1f35] hover:border-[#0d1f35]"
              } card-hover`}
            >
              {plan.tag && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider flex items-center gap-1.5"
                  style={{ background: "#00c6ff", color: "#020408" }}
                >
                  <Zap size={10} />
                  {plan.tag}
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: plan.color }}
                  />
                  <span className="text-xs font-mono text-[#4a7a9b] uppercase tracking-wider">{plan.name}</span>
                </div>
                <div className="text-2xl font-['Syne'] font-bold text-white mb-0.5">{plan.priceNote}</div>
                <div className="text-xs text-[#4a7a9b]">{plan.period}</div>
              </div>

              <p className="text-sm text-[#4a7a9b] leading-relaxed mb-6">{plan.desc}</p>

              <div className="flex flex-col gap-2.5 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-2.5">
                    <Check size={14} className="shrink-0 mt-0.5" style={{ color: plan.color }} />
                    <span className="text-sm text-[#e8f4ff]">{f}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contato"
                className={`w-full py-3.5 rounded-lg text-sm font-['Syne'] font-bold text-center flex items-center justify-center gap-2 transition-all group ${
                  plan.ctaStyle === "primary" ? "btn-primary" : "btn-outline"
                }`}
                style={
                  plan.ctaStyle === "outline"
                    ? { borderColor: `${plan.color}60`, color: plan.color }
                    : {}
                }
              >
                {plan.cta}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {guarantees.map((g) => (
            <div key={g} className="flex items-center gap-2">
              <Check size={14} className="text-[#00c6ff]" />
              <span className="text-sm text-[#4a7a9b]">{g}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
