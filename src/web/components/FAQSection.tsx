import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "O que é a Politikos?",
    a: "Uma plataforma de inteligência política e eleitoral com IA própria. Monitora pesquisas, redes sociais, mídia, adversários, fake news e coordena todas as frentes da campanha em um único ambiente.",
  },
  {
    q: "Em quanto tempo minha campanha fica operacional na plataforma?",
    a: "O onboarding é feito em até 48h após o contrato. Nossa equipe configura os parâmetros da disputa, conecta as fontes e entrega o dashboard pronto para uso.",
  },
  {
    q: "A plataforma funciona para qualquer cargo ou município?",
    a: "Sim. Funciona para disputas municipais, estaduais e federais. O IPER e o monitoramento territorial são calibrados para a abrangência do cargo disputado.",
  },
  {
    q: "Meus dados são compartilhados com outros clientes ou adversários?",
    a: "Nunca. Cada campanha opera em ambiente isolado. A Politikos possui política estrita de não atender candidatos concorrentes no mesmo cargo e base territorial.",
  },
  {
    q: "O que é o IPER?",
    a: "Índice de Potencial Eleitoral Regional — calculado diariamente com base em histórico eleitoral, desempenho digital, cobertura de mídia, militância, alianças, recursos e pressão de adversários. É o termômetro mais completo do seu potencial de vitória.",
  },
  {
    q: "Como a plataforma ajuda no combate a fake news?",
    a: "A Politikos detecta narrativas falsas em tempo real, estima alcance e impacto, e aciona o protocolo de resposta — incluindo suporte à produção de petições para derrubada de conteúdos junto à Justiça Eleitoral e ao Pardal.",
  },
  {
    q: "Existe suporte durante a campanha?",
    a: "Sim. Os planos incluem suporte via plataforma. O plano Campanha Pro inclui suporte dedicado 24/7 durante os períodos críticos da eleição.",
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#050c17]" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-['Syne'] font-bold text-white mb-3">
            Perguntas frequentes
          </h2>
        </motion.div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06 }}
              className={`glass rounded-xl border transition-all ${
                open === i ? "border-[#00c6ff]/25" : "border-[#0d1f35]"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
              >
                <span className={`text-sm font-['Syne'] font-semibold ${open === i ? "text-[#00c6ff]" : "text-[#e8f4ff]"}`}>
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus size={16} className="text-[#00c6ff] shrink-0" />
                ) : (
                  <Plus size={16} className="text-[#4a7a9b] shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-sm text-[#4a7a9b] leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
