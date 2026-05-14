type Step = { title: string; desc: string };
export default function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
      <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-stone-300"/>
      {steps.map((s, i) => (
        <div key={i} className="relative text-center">
          <div
            className="mx-auto w-14 h-14 rounded-full text-white font-display font-bold text-xl grid place-items-center shadow-lg relative z-10"
            style={{ backgroundColor: "var(--color-secondary)" }}
          >
            {i + 1}
          </div>
          <div className="mt-4 font-display font-bold text-navy text-lg">{s.title}</div>
          <div className="text-sm text-muted-foreground mt-1.5 max-w-[220px] mx-auto">{s.desc}</div>
        </div>
      ))}
    </div>
  );
}
