import { Plus } from "lucide-react";
type FAQ = { q: string; a: string };
export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((f, i) => (
        <details key={i} className="group bg-white border border-stone-200 rounded-2xl px-6 py-5 open:shadow-md transition">
          <summary className="cursor-pointer flex items-center justify-between gap-4 list-none font-display font-semibold text-navy text-lg">
            {f.q}
            <Plus className="w-5 h-5 transition-transform group-open:rotate-45 shrink-0" style={{ color: "var(--color-primary)" }}/>
          </summary>
          <p className="text-muted-foreground mt-3 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
