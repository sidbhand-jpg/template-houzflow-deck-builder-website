import SectionHeader from "@/components/site/SectionHeader";
import CTASection from "@/components/site/CTASection";
import { config } from "@/config";

const projects = [
  { title: "3-Car Garage — Full Broadcast System", category: "Garage Floor", img: "https://images.unsplash.com/photo-1558618047-f4e60cef8b3e?w=800&q=80" },
  { title: "Restaurant — Metallic Epoxy Feature Floor", category: "Metallic Epoxy", img: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=800&q=80" },
  { title: "40,000 sqft Warehouse — Industrial Polyurea", category: "Commercial", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" },
  { title: "Pool Deck — Cool-Deck Polyaspartic", category: "Pool Deck", img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80" },
  { title: "Basement — Moisture-Mitigating System", category: "Basement", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { title: "Auto Dealership — Showroom Polyaspartic", category: "Commercial", img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80" },
  { title: "Home Gym — Anti-Slip Epoxy", category: "Garage Floor", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" },
  { title: "Food Processing Facility — Coved Base System", category: "Commercial", img: "https://images.unsplash.com/photo-1565793979666-63b15ea9aaca?w=800&q=80" },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-32 pb-16 text-center relative overflow-hidden" style={{ backgroundColor: "var(--color-secondary)" }}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
        <div className="relative container-wide">
          <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-primary)" }}>Our Portfolio</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Floors We've Built</h1>
          <p className="text-white/75 max-w-2xl mx-auto text-lg">
            {config.projectsCompleted} installations across residential, commercial, and industrial applications. Here's a sample of what we've delivered.
          </p>
        </div>
      </section>

      <section className="section-y bg-slate-50">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {projects.map((p, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 aspect-[4/3]">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block" style={{ backgroundColor: "var(--color-primary)", color: "white" }}>
                    {p.category}
                  </span>
                  <div className="font-display font-bold text-white text-sm leading-tight">{p.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Want a Floor Like This?" subtitle="Free site visit and written quote. Most installs completed in a single day." />
    </>
  );
}
