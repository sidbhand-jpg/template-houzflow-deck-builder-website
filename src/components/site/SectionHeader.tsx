export default function SectionHeader({ eyebrow, title, subtitle, center = true, light = false }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl mb-12`}>
      {eyebrow && (
        <div className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--color-primary)" }}>
          {eyebrow}
        </div>
      )}
      <h2 className={`font-display text-3xl md:text-5xl font-bold ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-lg ${light ? "text-white/80" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}
