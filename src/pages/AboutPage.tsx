import { config } from "@/config";
import CTASection from "@/components/site/CTASection";
import { Shield, Award, Layers, Clock } from "lucide-react";

export default function AboutPage() {
  const values = [
    { icon: Layers, title: "Prep Is Everything", desc: "We diamond-grind every floor. No acid washes, no shortcuts. Proper prep is the only reason coatings last 20 years instead of 2." },
    { icon: Shield, title: "Written Warranty", desc: "We stand behind every installation with a written warranty. If the coating fails due to our workmanship, we come back and fix it." },
    { icon: Award, title: "Premium Materials", desc: "100% solids epoxy and polyaspartic only. We don't use water-based or box-store products — ever." },
    { icon: Clock, title: "Respect Your Time", desc: "Most installs done in one day. We arrive on time, work efficiently, and leave your space clean and ready to use." },
  ];

  return (
    <>
      <section className="pt-32 pb-20 text-white overflow-hidden relative" style={{ backgroundColor: "var(--color-secondary)" }}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
        <div className="relative container-wide max-w-4xl">
          <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-primary)" }}>About Us</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
            {config.yearsExperience}+ Years of Installing Floors That Last
          </h1>
          <p className="text-white/80 text-xl leading-relaxed">
            {config.businessName} was built on one belief: the only floor coating worth installing is one you'll never have to reinstall. That means no shortcuts on prep, no compromises on materials, and no jobs we're not proud to put our name on.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-wide max-w-3xl">
          <div className="prose prose-lg text-navy">
            <p>
              Most epoxy failures come down to one thing: the installer skipped proper prep. Acid washing, shot blasting, or just applying product over a dirty floor — these all lead to delamination within months.
            </p>
            <p>
              We diamond-grind every floor we coat. It takes longer and costs more than the shortcuts, but it's the only prep method that creates the mechanical bond needed for a permanent installation. Our floors don't peel because we don't cut corners where it counts.
            </p>
            <p>
              After {config.yearsExperience} years and {config.projectsCompleted} floors across the region, our reviews tell the story better than we can.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {[
              { value: config.yearsExperience + "+", label: "Years in Business" },
              { value: config.projectsCompleted, label: "Floors Installed" },
              { value: config.rating, label: "Star Rating" },
              { value: config.satisfactionRate, label: "Customer Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl font-bold" style={{ color: "var(--color-primary)" }}>{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-slate-50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-primary)" }}>How We Operate</div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-navy">Our Values in Practice</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-xl grid place-items-center mb-4" style={{ backgroundColor: "var(--color-primary)" }}>
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-display font-bold text-navy text-lg mb-2">{v.title}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Want to Work With Us?" subtitle="Free site visit, written quote, no pressure. We assess your concrete and tell you exactly what's needed — and what's not." />
    </>
  );
}
