import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check } from "lucide-react";

const problems = [
  "Relatórios isolados entregues tarde demais",
  "Equipes desconectadas tomando decisões cegas",
  "Fake news se espalhando antes da reação",
  "Adversário já ocupou o território narrativo",
  "Recursos jogados fora sem análise de impacto",
];

const solutions = [
  "Dashboard unificado, alertas em tempo real",
  "Todas as frentes operando com a mesma inteligência",
  "Detecção automática + resposta jurídica acelerada",
  "Antecipação de movimentos antes do dano consolidar",
  "Cada recurso alocado onde move voto de verdade",
];

export function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff4757]/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ff4757]/30 bg-[#ff4757]/5 text-[#ff4757] text-xs font-mono tracking-wider mb-4">
            O PROBLEMA
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            A sua campanha ainda opera<br />
            <span className="gradient-text">no escuro?</span>
          </h2>
          <p className="text-[#4a7a9b] text-lg max-w-xl mx-auto">
            Enquanto você espera o próximo relatório, o adversário já agiu. Isso vai acabar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass rounded-xl p-6 border border-[#ff4757]/15"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#ff4757]" />
              <span className="text-[#ff4757] text-sm font-['Syne'] font-bold tracking-wider">SEM A POLITIKOS</span>
            </div>
            <div className="flex flex-col gap-3">
              {problems.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 group"
                >
                  <X size={16} className="text-[#ff4757] shrink-0 mt-0.5" />
                  <span className="text-[#4a7a9b] text-sm leading-relaxed">{p}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass rounded-xl p-6 border border-[#00c6ff]/15"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#00c6ff]" />
              <span className="text-[#00c6ff] text-sm font-['Syne'] font-bold tracking-wider">COM A POLITIKOS</span>
            </div>
            <div className="flex flex-col gap-3">
              {solutions.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <Check size={16} className="text-[#00c6ff] shrink-0 mt-0.5" />
                  <span className="text-[#e8f4ff] text-sm leading-relaxed">{s}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
