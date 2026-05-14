import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { config } from "@/config";
import SectionHeader from "@/components/site/SectionHeader";
import LeadForm from "@/components/site/LeadForm";
import CTASection from "@/components/site/CTASection";
import FAQAccordion from "@/components/site/FAQAccordion";
import MapEmbed from "@/components/site/MapEmbed";
import { CheckCircle2, Star } from "lucide-react";

export default function CityPage() {
  const { city } = useParams<{ city: string }>();
  const area = config.serviceAreas.find((a) => a.slug === city);

  useEffect(() => {
    if (area) {
      document.title = `Epoxy & Polyaspartic Flooring in ${area.name}, ${config.stateShort} | ${config.businessName}`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          "content",
          `${config.businessName} installs epoxy garage floors, polyaspartic coatings, metallic epoxy and commercial flooring in ${area.name}${area.county ? ", " + area.county + " County" : ""}, ${config.stateShort}. Free quotes. Written warranty. Call ${config.phone}.`
        );
      }
    }
  }, [area]);

  if (!area) {
    return (
      <div className="container-wide section-y text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Location Not Found</h1>
        <p className="mt-4 text-muted-foreground">
          We may still serve your area!{" "}
          <Link to="/contact" className="underline" style={{ color: "var(--color-primary)" }}>
            Contact us
          </Link>{" "}
          to find out.
        </p>
      </div>
    );
  }

  const cityFaqs = [
    {
      q: `Do you install epoxy floors throughout ${area.name}${area.county ? `, ${area.county} County` : ""}?`,
      a: `Yes — we cover all neighbourhoods and zip codes in ${area.name} with no travel surcharges. Our local crew can typically schedule a free site visit within 1–2 business days.`,
    },
    {
      q: `What types of floors do you coat in ${area.name}?`,
      a: `We install epoxy garage floors, polyaspartic coatings, metallic epoxy, commercial warehouse floors, pool deck coatings, and basement floor systems throughout ${area.name} and the surrounding area.`,
    },
    {
      q: `How much does epoxy flooring cost in ${area.name}?`,
      a: `Pricing depends on square footage, concrete condition, and the coating system chosen. A typical 2-car garage in ${area.name} ranges from $1,500–$3,500 for a full broadcast epoxy system with polyaspartic topcoat. We provide detailed written quotes at no charge.`,
    },
    {
      q: `How long does epoxy floor installation take in ${area.name}?`,
      a: `Most residential garages and basements in ${area.name} are completed in a single day. Commercial projects depend on square footage. Polyaspartic topcoats are ready for foot traffic in 4–6 hours and vehicle traffic in 24 hours.`,
    },
  ];

  return (
    <>
      {/* ── CITY HERO ─────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-20 text-white overflow-hidden"
        style={{ backgroundColor: "var(--color-secondary)" }}
      >
        {/* Industrial grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
        <div className="relative container-wide flex flex-col lg:flex-row items-start gap-12">
          <div className="flex-1">
            <div className="text-sm font-medium uppercase tracking-widest mb-3 opacity-70">
              {config.businessName} · {area.name}, {config.stateShort}
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-5">
              Epoxy Flooring in{" "}
              <span style={{ color: "var(--color-primary)" }}>{area.name}</span>
            </h1>
            <p className="text-white/80 text-lg max-w-xl leading-relaxed mb-8">
              Professional epoxy, polyaspartic, and metallic floor coatings for {area.name} homeowners and businesses. Diamond-ground prep, premium materials, and a{" "}
              <strong className="text-white">written workmanship warranty</strong>.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {config.services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="px-4 py-2 rounded-full border border-white/25 text-white/90 text-sm hover:bg-white/10 transition"
                >
                  {s.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" style={{ color: "var(--color-primary)" }} />
                ))}
              </div>
              <span className="text-white/80 text-sm">
                {config.rating} stars · {config.reviewCount} verified reviews
              </span>
            </div>
          </div>
          <div className="w-full max-w-sm">
            <LeadForm variant="card" showCity showMessage={false} />
          </div>
        </div>
      </section>

      {/* ── WHY US IN THIS CITY ───────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide">
          <SectionHeader
            eyebrow={area.name}
            title={`Why ${area.name} Homeowners & Businesses Choose ${config.businessName}`}
          />
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              `Local crew based in the ${area.county || config.city} area`,
              `${config.yearsExperience}+ years installing floors in ${area.name}`,
              "Diamond-ground prep on every single job",
              "100% solids epoxy and polyaspartic — no water-based fillers",
              "Written workmanship warranty on all installations",
              `${config.projectsCompleted} floors installed across the region`,
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--color-primary)" }} />
                <span className="text-navy font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP ───────────────────────────────────────────────── */}
      <section className="section-y bg-slate-50">
        <div className="container-wide max-w-4xl">
          <SectionHeader
            eyebrow="Service Area"
            title={`We Come to You in ${area.name}`}
            subtitle="Free site visits, no travel fees within our service zone."
          />
          <MapEmbed query={`${area.name} ${config.stateShort} epoxy flooring contractor`} />
        </div>
      </section>

      {/* ── CITY FAQs ─────────────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide">
          <SectionHeader
            eyebrow={`${area.name} FAQ`}
            title={`Epoxy Flooring Questions from ${area.name} Customers`}
          />
          <FAQAccordion faqs={cityFaqs} />
        </div>
      </section>

      <CTASection
        title={`Ready for a Better Floor in ${area.name}?`}
        subtitle={`Free, no-obligation quote from ${config.businessName}. We visit your site, assess the concrete, and deliver a written estimate — usually same day.`}
      />
    </>
  );
}
