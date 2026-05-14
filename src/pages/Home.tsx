import { Link } from "react-router-dom";
import { Star, ArrowRight, CheckCircle2, ChevronRight, Shield, Clock, Award, Layers } from "lucide-react";
import { config } from "@/config";
import TrustBar from "@/components/site/TrustBar";
import ServiceCard from "@/components/site/ServiceCard";
import SectionHeader from "@/components/site/SectionHeader";
import ProcessSteps from "@/components/site/ProcessSteps";
import FAQAccordion from "@/components/site/FAQAccordion";
import CTASection from "@/components/site/CTASection";
import LeadForm from "@/components/site/LeadForm";

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" style={{ color: "var(--color-primary)" }} />
      ))}
    </div>
  );
}

// Before/after style comparison cards
const coatingComparison = [
  { label: "Bare Concrete", icon: "❌", points: ["Dusty & porous", "Stains permanently", "Cracks spread", "Hard to clean"] },
  { label: "Our Epoxy System", icon: "✅", points: ["Sealed & seamless", "Chemical resistant", "Crack-filled & bonded", "Wipes clean instantly"] },
];

export default function Home() {
  return (
    <>
      {/* ── HERO SECTION ──────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={config.hero.heroImage}
            alt="Professional epoxy floor installation"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          {/* Industrial grid overlay */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />
        </div>

        <div className="relative container-wide section-y pt-32 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: copy */}
          <div className="flex-1 text-white max-w-2xl">
            {/* Social proof pill */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <StarRating />
              <span className="text-sm font-medium">{config.rating} stars · {config.reviewCount} verified reviews</span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              {config.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-8 max-w-xl">
              {config.hero.subheadline}
            </p>

            {/* Trust bullets */}
            <ul className="space-y-2 mb-8">
              {[
                "Diamond-ground prep — the only prep that lasts",
                "Polyaspartic topcoat — UV stable, never yellows",
                "Most installs completed in one day",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-white/90 text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--color-primary)" }} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl font-semibold text-white text-center shadow-lg hover:brightness-110 transition-all"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {config.hero.ctaPrimary}
              </Link>
              <Link
                to="/our-work"
                className="px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition text-center flex items-center gap-2 justify-center"
              >
                {config.hero.ctaSecondary} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Lead form (desktop) */}
          <div className="hidden lg:block w-full max-w-sm">
            <LeadForm variant="card" showMessage={false} />
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────── */}
      <TrustBar />

      {/* ── WHY EPOXY FAILS / WHY WE'RE DIFFERENT ─────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide">
          <SectionHeader
            eyebrow="The Truth About Floor Coatings"
            title="Most Epoxy Fails. Ours Doesn't."
            subtitle="The difference comes down to one thing: prep. 90% of coating failures are caused by inadequate surface preparation. We diamond-grind every floor — no shortcuts."
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {coatingComparison.map((col) => (
              <div
                key={col.label}
                className={`rounded-2xl p-6 border-2 ${col.icon === "✅" ? "border-blue-200 bg-blue-50" : "border-stone-200 bg-stone-50"}`}
              >
                <div className="font-display font-bold text-lg text-navy mb-4 flex items-center gap-2">
                  <span>{col.icon}</span> {col.label}
                </div>
                <ul className="space-y-2">
                  {col.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-navy">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: col.icon === "✅" ? "var(--color-primary)" : "#94a3b8" }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION ──────────────────────────────────── */}
      <section className="bg-slate-50 section-y">
        <div className="container-wide">
          <SectionHeader
            eyebrow="What We Install"
            title="Floor Coating Systems for Every Application"
            subtitle="From residential garages to industrial warehouses — the right coating for every surface, environment, and budget."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ──────────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Real Customers"
            title={`${config.rating}-Star Reviews from Real Customers`}
            subtitle={`${config.reviewCount} reviews. Here's what people say about our floors.`}
          />
          <div className="grid md:grid-cols-2 gap-6">
            {config.testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <StarRating count={t.stars} />
                <p className="mt-3 text-navy font-medium leading-relaxed">"{t.text}"</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="font-display font-semibold text-navy">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.location}</div>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-white border border-slate-200 text-muted-foreground">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIFFERENTIATORS ───────────────────────────────────── */}
      <section className="section-y" style={{ backgroundColor: "var(--color-secondary)" }}>
        <div className="container-wide">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Built Different. Installed Right."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Layers, title: "Diamond Grind Prep", desc: "Every floor is ground to bare concrete. No exceptions. This is what makes coatings permanent." },
              { icon: Shield, title: "Written Warranty", desc: "We back every installation with a written workmanship warranty. If it fails, we come back and fix it." },
              { icon: Clock, title: "One-Day Installs", desc: "Most residential floors done in a single day. Back to normal by the next morning." },
              { icon: Award, title: "Premium Materials Only", desc: "100% solids epoxy and polyaspartic — never watered-down box-store products." },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white">
                <item.icon className="w-7 h-7 mb-4" style={{ color: "var(--color-primary)" }} />
                <div className="font-display font-semibold text-lg mb-2">{item.title}</div>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS SECTION ───────────────────────────────────── */}
      <section className="section-y bg-slate-50">
        <div className="container-wide">
          <SectionHeader
            eyebrow="How It Works"
            title="From Quote to Finished Floor"
            subtitle="A clear, fast process with no surprises. Most installs go from first contact to finished floor in under a week."
          />
          <ProcessSteps steps={config.processSteps} />
        </div>
      </section>

      {/* ── LEAD FORM MOBILE ──────────────────────────────────── */}
      <section className="section-y bg-white lg:hidden">
        <div className="container-wide max-w-lg mx-auto">
          <LeadForm variant="full" showMessage />
        </div>
      </section>

      {/* ── SERVICE AREAS ─────────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Where We Work"
            title={`Serving ${config.city} & Surrounding Areas`}
            subtitle="Local crews, no travel fees, fast scheduling within our service zone."
          />
          <div className="flex flex-wrap gap-3 justify-center">
            {config.serviceAreas.map((area) => (
              <Link
                key={area.slug}
                to={`/${area.slug}`}
                className="px-5 py-2.5 rounded-full border-2 border-slate-200 text-navy hover:border-blue-400 hover:text-blue-600 transition-all flex items-center gap-1.5 font-medium"
              >
                {area.name}
                <ChevronRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQs ──────────────────────────────────────────────── */}
      <section className="section-y bg-slate-50">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Questions"
            title="Everything You Need to Know About Epoxy Floors"
          />
          <FAQAccordion faqs={config.faqs} />
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <CTASection
        title="Ready for a Floor That Lasts?"
        subtitle="Get a free, no-pressure quote. We visit your site, assess the concrete, and give you a detailed written estimate — most delivered same day."
      />
    </>
  );
}
