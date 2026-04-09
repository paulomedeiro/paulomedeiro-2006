import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone, CalendarCheck } from "lucide-react";
import { LiveBadge } from "./LiveBadge";

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="demo" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00c6ff]/3 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00c6ff]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex justify-center mb-6">
            <LiveBadge label="VAGAS ABERTAS — 2026" />
          </div>

          <h2 className="text-4xl md:text-6xl font-['Syne'] font-bold text-white mb-6 leading-tight">
            A eleição já começou.<br />
            <span className="gradient-text">Você está pronto?</span>
          </h2>

          <p className="text-[#4a7a9b] text-xl mb-4 max-w-2xl mx-auto leading-relaxed">
            Campanhas que usam inteligência contínua chegam ao dia da eleição com mais informação, menos surpresas e mais controle do que o adversário consegue reagir.
          </p>

          <p className="text-[#e8f4ff] font-['Syne'] font-semibold text-lg mb-12">
            Fale com a equipe Politikos agora e veja a plataforma funcionando com dados reais da sua disputa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="mailto:contato@politikos.com.br"
              className="btn-primary glow-cyan px-8 py-4 rounded-lg text-base flex items-center justify-center gap-2 group"
            >
              <CalendarCheck size={18} />
              Solicitar Demonstração
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+5511000000000"
              className="btn-outline px-8 py-4 rounded-lg text-base flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              Falar com Especialista
            </a>
          </div>

          {/* Urgency block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass rounded-xl p-6 border border-[#ff4757]/20 max-w-xl mx-auto"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#ff4757]/10 border border-[#ff4757]/30 flex items-center justify-center shrink-0">
                <span className="text-[#ff4757] text-xs">⚡</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-['Syne'] font-semibold text-[#e8f4ff] mb-1">
                  Atenção: capacidade limitada por eleição
                </p>
                <p className="text-xs text-[#4a7a9b] leading-relaxed">
                  Para garantir exclusividade estratégica por disputa, a Politikos opera com número limitado de clientes por eleição. 
                  Candidatos do mesmo cargo na mesma base territorial não são atendidos simultaneamente.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
