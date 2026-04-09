import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, User, Briefcase, Megaphone, Scale, Users } from "lucide-react";

const audiences = [
  {
    icon: Building2,
    title: "Partidos",
    desc: "Visão consolidada de todas as candidaturas. Inteligência nacional e regional. Decisões de prioridade com base em dados.",
    color: "#00c6ff",
  },
  {
    icon: User,
    title: "Candidatos",
    desc: "Mais clareza sobre o cenário. Proteção reputacional. Capacidade de reagir rápido quando o adversário tenta te surpreender.",
    color: "#f5a623",
  },
  {
    icon: Briefcase,
    title: "Coordenação",
    desc: "Indicadores centralizados. Menos reuniões de alinhamento, mais ação. Toda a equipe operando com as mesmas prioridades.",
    color: "#00c6ff",
  },
  {
    icon: Megaphone,
    title: "Comunicação",
    desc: "Monitoramento narrativo, tendências de redes e mídia. Direção objetiva para conteúdo e timing de resposta.",
    color: "#f5a623",
  },
  {
    icon: Scale,
    title: "Jurídico",
    desc: "Identificação rápida de ataques, organização de evidências e suporte à petições. Reação processual em horas, não dias.",
    color: "#00c6ff",
  },
  {
    icon: Users,
    title: "Militância",
    desc: "Alinhamento de discurso, mobilização coordenada e direção clara. Sua base age unida, não dispersa.",
    color: "#f5a623",
  },
];

export function AudienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#050c17]" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            PARA QUEM É
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            Toda a cadeia de comando<br />
            <span className="gradient-text">em uma única plataforma</span>
          </h2>
          <p className="text-[#4a7a9b] text-lg max-w-xl mx-auto">
            Da liderança à militância — cada área da campanha recebe a inteligência que precisa.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {audiences.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-xl p-6 border border-[#0d1f35] card-hover flex flex-col gap-4"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: `${a.color}15`,
                  border: `1px solid ${a.color}30`,
                }}
              >
                <a.icon size={20} style={{ color: a.color }} />
              </div>
              <div>
                <h3 className="font-['Syne'] font-bold text-white text-base mb-2">{a.title}</h3>
                <p className="text-[#4a7a9b] text-sm leading-relaxed">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
