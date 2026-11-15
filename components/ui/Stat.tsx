type StatProps = {
  value: string;
  label: string;
  source?: string;
  tone?: "light" | "dark";
};

export function Stat({ value, label, source, tone = "light" }: StatProps) {
  return (
    <div>
      <p className={`stat-value ${tone === "dark" ? "text-white" : "text-teal-900"}`}>{value}</p>
      <p className={`mt-2 max-w-[15rem] text-[0.88rem] leading-snug ${tone === "dark" ? "text-white/65" : "text-ink-soft"}`}>{label}</p>
      {source && <p className={`mt-2 text-[0.7rem] leading-snug ${tone === "dark" ? "text-white/40" : "text-ink-mute"}`}>{source}</p>}
    </div>
  );
}
