import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CounterValue } from "./CounterValue";
import { TrendingUp, Zap, Shield, Target } from "lucide-react";

const metrics = [
  {
    icon: TrendingUp,
    value: 64,
    suffix: "%",
    label: "Mais velocidade de reação",
    desc: "Da detecção à resposta estratégica",
    color: "#00c6ff",
  },
  {
    icon: Target,
    value: 81,
    suffix: "%",
    label: "Menos improviso",
    desc: "Decisões baseadas em dados, não intuição",
    color: "#f5a623",
  },
  {
    icon: Shield,
    value: 3,
    suffix: "x",
    label: "Mais proteção reputacional",
    desc: "Fake news contidas antes de escalar",
    color: "#00c6ff",
  },
  {
    icon: Zap,
    value: 5570,
    suffix: "",
    label: "Municípios monitorados",
    desc: "Inteligência territorial completa",
    color: "#f5a623",
  },
];

export function MetricsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative">
      {/* Top divider */}
      <hr className="section-divider mb-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c6ff]/25 bg-[#00c6ff]/5 text-[#00c6ff] text-xs font-mono tracking-wider mb-4">
            IMPACTO REAL
          </div>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mb-4">
            Números que<br />
            <span className="gradient-text">mudam eleições</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-xl p-6 border border-[#0d1f35] card-hover flex flex-col gap-4"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${m.color}15`, border: `1px solid ${m.color}30` }}
              >
                <m.icon size={20} style={{ color: m.color }} />
              </div>
              <div>
                <div
                  className="text-4xl font-['Syne'] font-bold mb-1"
                  style={{ color: m.color }}
                >
                  <CounterValue end={m.value} suffix={m.suffix} duration={2000} />
                </div>
                <div className="text-sm font-['Syne'] font-semibold text-[#e8f4ff] mb-1">{m.label}</div>
                <div className="text-xs text-[#4a7a9b] leading-relaxed">{m.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <hr className="section-divider mt-0" />
    </section>
  );
}
