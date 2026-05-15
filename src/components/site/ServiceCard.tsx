import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/config";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
          decoding="async"
          width="800"
          height="600"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="p-6 flex-1 flex flex-col border-t-2 border-transparent group-hover:border-amber transition-colors" style={{ borderTopColor: undefined }}>
        <div className="font-display font-bold text-xl text-navy mb-2">{service.name}</div>
        <p className="text-sm text-muted-foreground flex-1">{service.desc}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
          Explore Service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
