import { Link } from "react-router-dom";
import { config } from "@/config";
import { Phone } from "lucide-react";

type Props = { title: string; subtitle?: string };

export default function CTASection({ title, subtitle }: Props) {
  return (
    <section className="section-y text-white relative overflow-hidden" style={{ backgroundColor: "var(--color-secondary)" }}>
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />
      <div className="relative container-wide text-center max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{title}</h2>
        {subtitle && <p className="text-white/75 text-lg mb-8 leading-relaxed">{subtitle}</p>}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/contact"
            className="px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:brightness-110 transition"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Get My Free Quote
          </Link>
          <a
            href={`tel:${config.phoneRaw}`}
            className="px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition flex items-center gap-2 justify-center"
          >
            <Phone className="w-4 h-4" /> Call {config.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
