export function LiveBadge({ label = "LIVE" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono font-semibold tracking-widest bg-[#ff4757]/10 text-[#ff4757] border border-[#ff4757]/30">
      <span className="w-1.5 h-1.5 rounded-full bg-[#ff4757] pulse-live inline-block" />
      {label}
    </span>
  );
}
