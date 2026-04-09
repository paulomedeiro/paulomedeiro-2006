import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Radio, Brain, Lightbulb, GitMerge, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: Radio,
    num: "01",
    title: "Captura de Sinais",
    desc: "A plataforma coleta, em tempo real, dados de pesquisas, redes sociais, mídia, candidatos, jurídico e base territorial.",
    detail: "Fontes integradas: AtlasIntel, Quaest, Paraná Pesquisas, Pardal, APIs de redes sociais, portais de mídia.",
  },
  {
    icon: Brain,
    num: "02",
    title: "Leitura Analítica",
    desc: "IA própria correlaciona os dados, revela tendências, vulnerabilidades, oportunidades e mudanças de cenário.",
    detail: "Modelos preditivos atualizam o IPER e os scores de risco a cada ciclo.",
  },
  {
    icon: Lightbulb,
    num: "03",
    title: "Inteligência Aplicada",
    desc: "A campanha recebe orientações práticas — comunicação, território, reação, defesa reputacional.",
    detail: "Briefings automáticos entregues para cada área da campanha.",
  },
  {
    icon: GitMerge,
    num: "04",
    title: "Coordenação Operacional",
    desc: "Candidato, comunicação, jurídico, militância e coordenação atuam sincronizados — sem reuniões de alinhamento desnecessárias.",
    detail: "Todos na mesma base analítica, com os mesmos alertas e prioridades.",
  },
  {
    icon: RefreshCw,
    num: "05",
    title: "Ajuste Contínuo",
    desc: "O ciclo não para. A cada ação ou evento, a plataforma recalibra as análises e recomendações automaticamente.",
    detail: "Melhoria contínua orientada por dados — sem esperar o próximo relatório.",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="como-funciona" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#050c17]" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00c6ff]/3 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            FLUXO OPERACIONAL
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            Da coleta de dados<br />
            <span className="gradient-text">à vantagem estratégica</span>
          </h2>
          <p className="text-[#4a7a9b] text-lg max-w-xl mx-auto">
            5 etapas, um ciclo contínuo. Sua campanha nunca mais opera por intuição.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 lg:left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-[#00c6ff]/30 via-[#0078d4]/20 to-transparent hidden sm:block" />

          <div className="flex flex-col gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`flex gap-6 lg:gap-12 items-start ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content side */}
                <div className={`flex-1 glass rounded-xl p-6 border border-[#0d1f35] card-hover ${i % 2 !== 0 ? "lg:text-right" : ""}`}>
                  <div className={`flex items-center gap-3 mb-3 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                    <span className="text-xs font-mono text-[#4a7a9b]">{step.num}</span>
                    <h3 className="text-lg font-['Syne'] font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-[#4a7a9b] text-sm leading-relaxed mb-3">{step.desc}</p>
                  <p className="text-[10px] font-mono text-[#00c6ff]/70 leading-relaxed">{step.detail}</p>
                </div>

                {/* Center icon (hidden on mobile) */}
                <div className="hidden lg:flex items-center justify-center shrink-0">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center glow-cyan-sm"
                    style={{
                      background: "linear-gradient(135deg, rgba(0,198,255,0.15), rgba(0,120,212,0.1))",
                      border: "1px solid rgba(0,198,255,0.25)",
                    }}
                  >
                    <step.icon size={24} className="text-[#00c6ff]" />
                  </div>
                </div>

                {/* Empty spacer */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
