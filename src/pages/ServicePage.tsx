import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { config } from "@/config";
import SectionHeader from "@/components/site/SectionHeader";
import LeadForm from "@/components/site/LeadForm";
import CTASection from "@/components/site/CTASection";
import FAQAccordion from "@/components/site/FAQAccordion";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = config.services.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      document.title = `${service.name} in ${config.city} | ${config.businessName}`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", service.longDesc.slice(0, 155));
    }
  }, [service]);

  if (!service) {
    return (
      <div className="container-wide section-y text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Service Not Found</h1>
        <Link to="/" className="mt-4 inline-block underline" style={{ color: "var(--color-primary)" }}>Back to Home</Link>
      </div>
    );
  }

  return (
    <>
      {/* ── SERVICE HERO ──────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-end pb-12 overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
        </div>
        <div className="relative container-wide pt-32">
          <div className="text-sm font-medium text-white/70 uppercase tracking-widest mb-3">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            Services
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            {service.name}
          </h1>
          <p className="text-white/85 text-lg max-w-2xl">{service.desc}</p>
        </div>
      </section>

      {/* ── CONTENT + FORM ────────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{service.longDesc}</p>

            <h2 className="font-display text-2xl font-bold text-navy mb-5">What's Included</h2>
            <ul className="space-y-3 mb-10">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--color-primary)" }} />
                  <span className="text-navy">{b}</span>
                </li>
              ))}
            </ul>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="font-display font-semibold text-navy mb-4">Other Coating Systems</div>
              <div className="space-y-2">
                {config.services.filter((s) => s.slug !== slug).slice(0, 5).map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-600 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:max-w-sm">
            <div className="sticky top-28">
              <LeadForm variant="card" defaultService={service.slug} showMessage />
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE FAQs ──────────────────────────────────────── */}
      <section className="section-y bg-slate-50">
        <div className="container-wide">
          <SectionHeader eyebrow="FAQ" title={`${service.name} — Common Questions`} />
          <FAQAccordion faqs={service.faqs} />
        </div>
      </section>

      <CTASection
        title={`Ready to Install ${service.name}?`}
        subtitle="Free site visit and written quote. Most residential installs completed in one day."
      />
    </>
  );
}
