import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { LiveBadge } from "./LiveBadge";

/* ─── Shared mini components ─── */
function MiniBar({ value, color, delay = 0 }: { value: number; color: string; delay?: number }) {
  return (
    <div className="h-1.5 bg-[#0d1f35] rounded-full overflow-hidden flex-1">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass rounded p-2 border border-[#0d1f35]">
      <div className="text-[9px] font-mono text-[#4a7a9b] mb-1">{label}</div>
      <div className="text-base font-['Syne'] font-bold" style={{ color }}>{value}</div>
    </div>
  );
}

function SectionHeader({ title, badge }: { title: string; badge?: boolean }) {
  return (
    <div className="px-3 py-2 border-b border-[#0d1f35] flex items-center justify-between">
      <span className="text-[10px] font-['Syne'] font-bold text-[#e8f4ff] tracking-wider">{title}</span>
      {badge && <LiveBadge label="TEMPO REAL" />}
    </div>
  );
}

/* ─── Screen: Dashboard ─── */
function ScreenDashboard() {
  const candidates = [
    { name: "Candidato A", party: "PSD", iper: 87, trend: "+4.2%", color: "linear-gradient(90deg,#00c6ff,#0078d4)" },
    { name: "Candidato B", party: "PT",  iper: 73, trend: "+1.1%", color: "linear-gradient(90deg,#f5a623,#e8962a)" },
    { name: "Candidato C", party: "PP",  iper: 61, trend: "-2.3%", color: "linear-gradient(90deg,#4a7a9b,#2d5a7b)" },
  ];
  const alerts = [
    { type: "FAKE NEWS", msg: "Desinformação detectada — resposta jurídica preparada", time: "2min", color: "#ff4757" },
    { type: "TENDÊNCIA", msg: "Hashtag adversária em alta — monitorando narrativa",      time: "8min", color: "#f5a623" },
    { type: "IPER",      msg: "Índice subiu 4.2pts após evento em SP",                  time: "15min", color: "#00c6ff" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="IPER Médio"      value="78/100" color="#f5a623" />
        <StatCard label="Alertas Ativos"  value="3"      color="#ff4757" />
        <StatCard label="Municípios"      value="5570"   color="#00c6ff" />
        <StatCard label="Cobertura Social" value="94%"   color="#00c6ff" />
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="MAPA COMPETITIVO" badge />
        <div className="p-3 flex flex-col gap-2">
          {candidates.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-2">
              <div className="w-16 text-[9px] font-mono text-[#e8f4ff] truncate">{c.name}</div>
              <div className="w-6 text-[8px] text-[#4a7a9b]">{c.party}</div>
              <MiniBar value={c.iper} color={c.color} delay={0.2 + i * 0.1} />
              <div className="w-7 text-[9px] font-mono text-[#00c6ff]">{c.iper}</div>
              <div className="w-10 text-[9px] font-mono text-right" style={{ color: c.trend.startsWith("+") ? "#00c6ff" : "#ff4757" }}>{c.trend}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        {alerts.map((a, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="glass rounded px-3 py-2 border-l-2 flex items-center gap-3" style={{ borderLeftColor: a.color }}>
            <span className="text-[8px] font-mono font-bold shrink-0 px-1.5 py-0.5 rounded" style={{ color: a.color, background: `${a.color}15` }}>{a.type}</span>
            <span className="text-[9px] text-[#4a7a9b] flex-1 truncate">{a.msg}</span>
            <span className="text-[8px] font-mono text-[#4a7a9b] shrink-0">{a.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Screen: IPER ─── */
function ScreenIPER() {
  const regions = [
    { name: "São Paulo",        iper: 84, delta: "+3.1", pop: "1.2M", color: "#00c6ff" },
    { name: "Campinas",         iper: 77, delta: "+1.8", pop: "380K", color: "#00c6ff" },
    { name: "Santo André",      iper: 71, delta: "+0.4", pop: "215K", color: "#f5a623" },
    { name: "Sorocaba",         iper: 63, delta: "-1.2", pop: "180K", color: "#f5a623" },
    { name: "Ribeirão Preto",   iper: 58, delta: "-2.5", pop: "160K", color: "#4a7a9b" },
  ];
  const dims = [
    { label: "Histórico eleitoral", val: 88 },
    { label: "Redes sociais",        val: 74 },
    { label: "Cobertura de mídia",   val: 61 },
    { label: "Força da militância",  val: 79 },
    { label: "Alianças e recursos",  val: 82 },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="IPER Global"    value="76/100" color="#f5a623" />
        <StatCard label="Territórios"    value="5 regiões" color="#00c6ff" />
        <StatCard label="Variação 7d"    value="+2.4pts" color="#00c6ff" />
        <StatCard label="Ranking"        value="#1 partido" color="#f5a623" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {/* Dimensões */}
        <div className="glass rounded border border-[#0d1f35] overflow-hidden">
          <SectionHeader title="DIMENSÕES DO IPER" />
          <div className="p-3 flex flex-col gap-2">
            {dims.map((d, i) => (
              <motion.div key={d.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }} className="flex items-center gap-2">
                <div className="w-28 text-[9px] text-[#4a7a9b] truncate">{d.label}</div>
                <MiniBar value={d.val} color="linear-gradient(90deg,#f5a623,#f7d794)" delay={0.15 + i * 0.07} />
                <div className="w-6 text-[9px] font-mono text-[#f5a623]">{d.val}</div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Regiões */}
        <div className="glass rounded border border-[#0d1f35] overflow-hidden">
          <SectionHeader title="IPER POR REGIÃO" badge />
          <div className="p-3 flex flex-col gap-2">
            {regions.map((r, i) => (
              <motion.div key={r.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }} className="flex items-center gap-2">
                <div className="w-24 text-[9px] font-mono text-[#e8f4ff] truncate">{r.name}</div>
                <div className="flex-1">
                  <MiniBar value={r.iper} color={`linear-gradient(90deg,${r.color},${r.color}88)`} delay={0.2 + i * 0.07} />
                </div>
                <div className="w-6 text-[9px] font-mono" style={{ color: r.color }}>{r.iper}</div>
                <div className="w-9 text-[8px] font-mono text-right" style={{ color: r.delta.startsWith("+") ? "#00c6ff" : "#ff4757" }}>{r.delta}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      {/* Trend sparkline placeholder */}
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="EVOLUÇÃO DO IPER — ÚLTIMOS 30 DIAS" />
        <div className="p-3 h-14 flex items-end gap-1">
          {[62,65,63,68,67,71,70,73,72,74,75,76,74,77,78,76,79,80,78,81,80,82,80,83,82,84,83,85,84,84].map((v, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${((v - 60) / 30) * 100}%` }}
              transition={{ duration: 0.4, delay: i * 0.025, ease: "easeOut" }}
              className="flex-1 rounded-sm"
              style={{ background: i > 24 ? "#00c6ff" : "#0d1f35", minWidth: 2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Screen: Pesquisas ─── */
function ScreenPesquisas() {
  const polls = [
    { name: "AtlasIntel", date: "08 Abr", cand: "Candidato A", pct: 34.2, margin: "±1.8", color: "#00c6ff" },
    { name: "Quaest",     date: "06 Abr", cand: "Candidato A", pct: 31.8, margin: "±2.1", color: "#00c6ff" },
    { name: "Paraná",     date: "04 Abr", cand: "Candidato A", pct: 33.5, margin: "±2.4", color: "#00c6ff" },
  ];
  const intentions = [
    { label: "Candidato A", val: 34, color: "#00c6ff" },
    { label: "Candidato B", val: 27, color: "#f5a623" },
    { label: "Candidato C", val: 19, color: "#4a7a9b" },
    { label: "Brancos/Nulos", val: 12, color: "#2d5a7b" },
    { label: "NS/NR",        val: 8,  color: "#1a3a5c" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="Última pesquisa"  value="34.2%" color="#00c6ff" />
        <StatCard label="Variação 30d"     value="+2.8pp" color="#00c6ff" />
        <StatCard label="Pesquisas ativas" value="3 fontes" color="#f5a623" />
        <StatCard label="Tendência"        value="↑ Alta"  color="#00c6ff" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="glass rounded border border-[#0d1f35] overflow-hidden">
          <SectionHeader title="INTENÇÃO DE VOTO — MÉDIA" badge />
          <div className="p-3 flex flex-col gap-2">
            {intentions.map((it, i) => (
              <motion.div key={it.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }} className="flex items-center gap-2">
                <div className="w-24 text-[9px] text-[#4a7a9b] truncate">{it.label}</div>
                <MiniBar value={it.val * 2} color={it.color} delay={0.15 + i * 0.07} />
                <div className="w-8 text-[9px] font-mono" style={{ color: it.color }}>{it.val}%</div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="glass rounded border border-[#0d1f35] overflow-hidden">
          <SectionHeader title="ÚLTIMAS PESQUISAS" />
          <div className="p-3 flex flex-col gap-2">
            {polls.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-2 py-1 border-b border-[#0d1f35] last:border-0">
                <div>
                  <div className="text-[9px] font-mono font-bold text-[#e8f4ff]">{p.name}</div>
                  <div className="text-[8px] text-[#4a7a9b]">{p.date} · {p.margin}</div>
                </div>
                <div className="ml-auto text-sm font-['Syne'] font-bold" style={{ color: p.color }}>{p.pct}%</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="SÉRIE HISTÓRICA — INTENÇÃO DE VOTO" />
        <div className="p-3 h-12 flex items-end gap-0.5">
          {[28,29,28,30,29,31,30,31,32,31,33,32,31,33,32,34,33,34,33,35,34,35,34,34,35,34,35,34,35,34].map((v, i) => (
            <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${((v - 26) / 12) * 100}%` }} transition={{ duration: 0.4, delay: i * 0.025, ease: "easeOut" }} className="flex-1 rounded-sm" style={{ background: v >= 34 ? "#00c6ff" : "#1a3a5c", minWidth: 2 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Screen: Redes Sociais ─── */
function ScreenRedes() {
  const platforms = [
    { name: "Instagram", followers: "142K", growth: "+8.4%", engagement: "4.2%",  color: "#e1306c" },
    { name: "TikTok",    followers: "89K",  growth: "+22.1%", engagement: "7.8%", color: "#00f2ea" },
    { name: "YouTube",   followers: "34K",  growth: "+5.1%",  engagement: "3.1%", color: "#ff0000" },
    { name: "X/Twitter", followers: "67K",  growth: "+3.2%",  engagement: "1.9%", color: "#1da1f2" },
  ];
  const trending = [
    { tag: "#CandidatoA2026",  volume: 48200, trend: "+340%", alert: false },
    { tag: "#VotoCandidatoA",  volume: 21700, trend: "+180%", alert: false },
    { tag: "#ForaCandidatoA",  volume: 8400,  trend: "+620%", alert: true },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="Alcance Total"   value="332K"  color="#00c6ff" />
        <StatCard label="Eng. Médio"      value="4.8%"  color="#f5a623" />
        <StatCard label="Menções 24h"     value="12.4K" color="#00c6ff" />
        <StatCard label="Sentimento +"    value="67%"   color="#00c6ff" />
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="DESEMPENHO POR PLATAFORMA" badge />
        <div className="p-3 grid grid-cols-4 gap-2">
          {platforms.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.09 }} className="flex flex-col gap-1 p-2 rounded border border-[#0d1f35] bg-[#050c17]">
              <div className="text-[9px] font-mono font-bold" style={{ color: p.color }}>{p.name}</div>
              <div className="text-sm font-['Syne'] font-bold text-[#e8f4ff]">{p.followers}</div>
              <div className="text-[8px] text-[#00c6ff]">{p.growth} seguidores</div>
              <div className="text-[8px] text-[#4a7a9b]">Eng: {p.engagement}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="HASHTAGS EM TEMPO REAL" badge />
        <div className="p-3 flex flex-col gap-2">
          {trending.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-2 py-1 border-b border-[#0d1f35] last:border-0">
              <div className="flex-1">
                <span className="text-[9px] font-mono font-bold" style={{ color: t.alert ? "#ff4757" : "#00c6ff" }}>{t.tag}</span>
              </div>
              <div className="text-[9px] text-[#4a7a9b]">{t.volume.toLocaleString()} menções</div>
              <div className="text-[9px] font-mono ml-2" style={{ color: t.alert ? "#ff4757" : "#00c6ff" }}>{t.trend}</div>
              {t.alert && <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-[#ff4757]/15 text-[#ff4757] border border-[#ff4757]/30">ALERTA</span>}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Screen: Fake News ─── */
function ScreenFakeNews() {
  const incidents = [
    { title: "Vídeo adulterado de discurso",     platform: "WhatsApp", reach: "84K",  status: "PETIÇÃO ENVIADA", severity: "alta",  time: "2h" },
    { title: "Perfil falso com foto do candidato", platform: "Instagram", reach: "31K", status: "EM ANÁLISE",      severity: "média", time: "5h" },
    { title: "Print editado de declaração",       platform: "X/Twitter",  reach: "12K", status: "CONTIDO",        severity: "baixa", time: "1d" },
  ];
  const sevColors: Record<string, string> = { alta: "#ff4757", média: "#f5a623", baixa: "#4a7a9b" };
  const statColors: Record<string, string> = { "PETIÇÃO ENVIADA": "#00c6ff", "EM ANÁLISE": "#f5a623", "CONTIDO": "#00c6ff" };
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="Incidentes 7d"  value="3 ativos"   color="#ff4757" />
        <StatCard label="Alcance total"  value="127K"       color="#ff4757" />
        <StatCard label="Contidos"       value="11 total"   color="#00c6ff" />
        <StatCard label="Resp. média"    value="1h 40min"   color="#f5a623" />
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <div className="px-3 py-2 border-b border-[#0d1f35] flex items-center justify-between">
          <span className="text-[10px] font-['Syne'] font-bold text-[#e8f4ff] tracking-wider">INCIDENTES ATIVOS</span>
          <LiveBadge label="MONITORANDO" />
        </div>
        <div className="p-3 flex flex-col gap-2">
          {incidents.map((inc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded p-2 border flex flex-col gap-1" style={{ borderColor: `${sevColors[inc.severity]}30`, background: `${sevColors[inc.severity]}05` }}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="text-[10px] font-['Syne'] font-semibold text-[#e8f4ff]">{inc.title}</div>
                  <div className="text-[8px] text-[#4a7a9b] mt-0.5">{inc.platform} · Alcance: {inc.reach} · {inc.time} atrás</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[7px] font-mono px-1.5 py-0.5 rounded" style={{ color: sevColors[inc.severity], background: `${sevColors[inc.severity]}15`, border: `1px solid ${sevColors[inc.severity]}30` }}>
                    {inc.severity.toUpperCase()}
                  </span>
                  <span className="text-[7px] font-mono px-1.5 py-0.5 rounded" style={{ color: statColors[inc.status], background: `${statColors[inc.status]}10`, border: `1px solid ${statColors[inc.status]}25` }}>
                    {inc.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="PROTOCOLO DE CONTENÇÃO" />
        <div className="p-3 flex items-center gap-4">
          {[
            { step: "1", label: "Detecção", done: true },
            { step: "2", label: "Análise", done: true },
            { step: "3", label: "Resposta Narrativa", done: true },
            { step: "4", label: "Petição Jurídica", done: false },
            { step: "5", label: "Derrubada", done: false },
          ].map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-mono font-bold border ${s.done ? "bg-[#00c6ff]/20 border-[#00c6ff]/40 text-[#00c6ff]" : "bg-[#0d1f35] border-[#0d1f35] text-[#4a7a9b]"}`}>{s.step}</div>
              <div className="text-[7px] text-center text-[#4a7a9b] leading-tight">{s.label}</div>
              {i < 4 && <div className="absolute" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Screen: Jurídico ─── */
function ScreenJuridico() {
  const cases = [
    { num: "#JE-2026-041", title: "Remoção de vídeo adulterado",     status: "Petição enviada", court: "TRE-SP", priority: "URGENTE", pcolor: "#ff4757" },
    { num: "#JE-2026-038", title: "Derrubada de perfil falso",       status: "Em análise — Pardal", court: "TSE",    priority: "ALTA",    pcolor: "#f5a623" },
    { num: "#JE-2026-033", title: "Site de desinformação",           status: "Aguardando decisão",  court: "TRE-SP", priority: "MÉDIA",   pcolor: "#4a7a9b" },
    { num: "#JE-2026-029", title: "Propaganda irregular adversário", status: "Deferido — removido",  court: "TSE",    priority: "OK",      pcolor: "#00c6ff" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="Casos ativos"  value="3"        color="#ff4757" />
        <StatCard label="Deferidos"     value="8 total"  color="#00c6ff" />
        <StatCard label="Resp. jurídica" value="2.1h"    color="#f5a623" />
        <StatCard label="Integração"    value="Pardal ✓" color="#00c6ff" />
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="CASOS JURÍDICOS ELEITORAIS" badge />
        <div className="p-3 flex flex-col gap-2">
          {cases.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.09 }} className="flex items-center gap-2 py-1.5 border-b border-[#0d1f35] last:border-0">
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-['Syne'] font-semibold text-[#e8f4ff] truncate">{c.title}</div>
                <div className="text-[8px] text-[#4a7a9b] mt-0.5 font-mono">{c.num} · {c.court} · {c.status}</div>
              </div>
              <span className="text-[7px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0" style={{ color: c.pcolor, background: `${c.pcolor}15`, border: `1px solid ${c.pcolor}30` }}>{c.priority}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="GERAÇÃO DE PETIÇÃO ASSISTIDA POR IA" />
        <div className="p-3 flex flex-col gap-2">
          <div className="text-[9px] text-[#4a7a9b] leading-relaxed">
            Com base no incidente <span className="text-[#00c6ff]">#JE-2026-041</span>, a IA identificou fundamentos para petição ao TRE-SP com base nos arts. 57-B e 57-D da Lei 9.504/97 e Resolução TSE 23.714/2022.
          </div>
          <div className="flex gap-2 mt-1">
            <div className="flex-1 bg-[#0d1f35] rounded px-2 py-1.5 text-[8px] font-mono text-[#4a7a9b]">
              Petição_TRE_SP_041_2026.pdf<br />
              <span className="text-[#00c6ff]">Pronto para revisão →</span>
            </div>
            <div className="flex-1 bg-[#0d1f35] rounded px-2 py-1.5 text-[8px] font-mono text-[#4a7a9b]">
              Evidências: 3 capturas<br />
              <span className="text-[#f5a623]">Organizadas automaticamente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Screen: Coordenação ─── */
function ScreenCoordenacao() {
  const tasks = [
    { area: "Comunicação",  task: "Emitir nota sobre vídeo falso",        who: "Eq. Comm.",  deadline: "Hoje 18h",  status: "urgente", sc: "#ff4757" },
    { area: "Jurídico",     task: "Assinar petição TRE-SP #041",           who: "Dr. Mendes", deadline: "Hoje 20h",  status: "urgente", sc: "#ff4757" },
    { area: "Militância",   task: "Mobilizar base no interior para evento", who: "Coord. SP",  deadline: "Amanhã",    status: "andamento", sc: "#f5a623" },
    { area: "Marketing",    task: "Boost Instagram Stories — votação",     who: "Ag. Digital", deadline: "Quinta",   status: "pendente", sc: "#4a7a9b" },
    { area: "Candidato",    task: "Briefing antes da entrevista Band",     who: "Assessoria", deadline: "Sex 09h",   status: "pendente", sc: "#4a7a9b" },
  ];
  const briefings = [
    { area: "Comunicação",  msg: "Narrativa ciano em alta — priorizar resposta positiva nas redes" },
    { area: "Jurídico",     msg: "3 casos ativos — Petição #041 requer assinatura urgente" },
    { area: "Coordenação",  msg: "IPER subiu 4.2pts — manter cadência de eventos presenciais" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="Tarefas ativas"  value="5"           color="#f5a623" />
        <StatCard label="Urgentes"        value="2"           color="#ff4757" />
        <StatCard label="Áreas alinhadas" value="6/6"         color="#00c6ff" />
        <StatCard label="Última sinc."    value="Há 4min"     color="#00c6ff" />
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="TAREFAS E PRIORIDADES" badge />
        <div className="p-3 flex flex-col gap-1.5">
          {tasks.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-2 py-1 border-b border-[#0d1f35] last:border-0">
              <span className="text-[7px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0" style={{ color: t.sc, background: `${t.sc}15`, border: `1px solid ${t.sc}25` }}>{t.area}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-['Syne'] font-semibold text-[#e8f4ff] truncate">{t.task}</div>
                <div className="text-[8px] text-[#4a7a9b]">{t.who} · {t.deadline}</div>
              </div>
              <span className="text-[7px] font-mono px-1.5 py-0.5 rounded" style={{ color: t.sc, background: `${t.sc}10` }}>{t.status}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="glass rounded border border-[#0d1f35] overflow-hidden">
        <SectionHeader title="BRIEFINGS AUTOMÁTICOS POR ÁREA" />
        <div className="p-3 flex flex-col gap-2">
          {briefings.map((b, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.08 }} className="flex items-start gap-2">
              <span className="text-[8px] font-mono text-[#00c6ff] shrink-0 mt-0.5">→</span>
              <div>
                <span className="text-[9px] font-mono font-bold text-[#e8f4ff]">[{b.area}]</span>
                <span className="text-[9px] text-[#4a7a9b] ml-1">{b.msg}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main component ─── */
const navItems = ["Dashboard", "IPER", "Pesquisas", "Redes", "Fake News", "Jurídico", "Coordenação"];

const screens: Record<string, React.ReactNode> = {
  Dashboard: <ScreenDashboard />,
  IPER:      <ScreenIPER />,
  Pesquisas: <ScreenPesquisas />,
  Redes:     <ScreenRedes />,
  "Fake News": <ScreenFakeNews />,
  Jurídico:  <ScreenJuridico />,
  "Coordenação":  <ScreenCoordenacao />,
};

const urlMap: Record<string, string> = {
  Dashboard:   "dashboard",
  IPER:        "iper",
  Pesquisas:   "pesquisas",
  Redes:       "redes-sociais",
  "Fake News": "fake-news",
  Jurídico:    "juridico",
  "Coordenação": "coordenacao",
};

export function DashboardMockup() {
  const [active, setActive] = useState("Dashboard");

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      className="relative w-full max-w-5xl mx-auto float-anim"
    >
      {/* Browser chrome */}
      <div className="rounded-xl overflow-hidden border border-[#00c6ff]/20 shadow-2xl shadow-[#00c6ff]/5">
        {/* Title bar */}
        <div className="bg-[#050c17] px-4 py-3 flex items-center gap-3 border-b border-[#0d1f35]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff4757]/80" />
            <div className="w-3 h-3 rounded-full bg-[#f5a623]/80" />
            <div className="w-3 h-3 rounded-full bg-[#00c6ff]/80" />
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-[#0d1f35] rounded px-3 py-1 text-[10px] font-mono text-[#4a7a9b] flex items-center gap-2">
              <span className="text-[#00c6ff]">🔒</span>
              app.politikos.ai/{urlMap[active]}
            </div>
          </div>
          <LiveBadge />
        </div>

        {/* Dashboard content */}
        <div className="bg-[#050c17] p-4 grid grid-cols-12 gap-3">
          {/* Left sidebar */}
          <div className="col-span-2 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`px-2 py-1.5 rounded text-[10px] font-['Syne'] text-left w-full transition-all duration-150 ${
                  active === item
                    ? "bg-[#00c6ff]/10 text-[#00c6ff] border border-[#00c6ff]/20"
                    : "text-[#4a7a9b] hover:text-[#e8f4ff] hover:bg-[#0d1f35]/50 border border-transparent"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Main area — animated screen swap */}
          <div className="col-span-10 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                {screens[active]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Glow below */}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#00c6ff]/8 blur-3xl rounded-full pointer-events-none" />
    </motion.div>
  );
}
