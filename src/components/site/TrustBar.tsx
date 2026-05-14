import { config } from "@/config";
import { Star, ShieldCheck, Clock, Layers } from "lucide-react";

export default function TrustBar() {
  const items = [
    { icon: Star, label: `${config.rating}-Star Rated`, sub: `${config.reviewCount} verified reviews` },
    { icon: Layers, label: "Diamond Ground Prep", sub: "On every single job" },
    { icon: ShieldCheck, label: "Written Warranty", sub: "All installations covered" },
    { icon: Clock, label: "One-Day Installs", sub: "Most jobs done same day" },
  ];

  return (
    <div className="border-b border-slate-100" style={{ backgroundColor: "var(--color-secondary)" }}>
      <div className="container-wide py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="w-5 h-5 shrink-0" style={{ color: "var(--color-primary)" }} />
              <div>
                <div className="text-white font-semibold text-sm leading-tight">{item.label}</div>
                <div className="text-white/60 text-xs">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
