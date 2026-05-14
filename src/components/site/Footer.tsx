import { Link } from "react-router-dom";
import { config } from "@/config";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: "var(--color-secondary)" }}>
      <div className="container-wide py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="font-display text-2xl font-bold mb-3">{config.businessName}</div>
          <p className="text-white/70 text-sm leading-relaxed mb-5 max-w-xs">{config.tagline}</p>
          <div className="space-y-2 text-sm text-white/80">
            <a href={`tel:${config.phoneRaw}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--color-primary)" }} />
              {config.phone}
            </a>
            <a href={`mailto:${config.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4 shrink-0" style={{ color: "var(--color-primary)" }} />
              {config.email}
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--color-primary)" }} />
              {config.address}
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <div className="font-display font-semibold mb-4 text-lg" style={{ color: "var(--color-primary)" }}>Services</div>
          <ul className="space-y-2 text-sm text-white/80">
            {config.services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-white transition-colors">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Areas */}
        <div>
          <div className="font-display font-semibold mb-4 text-lg" style={{ color: "var(--color-primary)" }}>Service Areas</div>
          <div className="flex flex-wrap gap-2">
            {config.serviceAreas.map((a) => (
              <Link key={a.slug} to={`/${a.slug}`}
                className="px-3 py-1 text-xs rounded-full border border-white/20 text-white/80 hover:border-white/50 hover:text-white transition-colors">
                {a.name}
              </Link>
            ))}
          </div>
          <div className="mt-6 text-xs text-white/60 space-y-1">
            <div>License #{config.licenseNumber}</div>
            <div>Licensed & Insured in {config.state}</div>
          </div>
        </div>

        {/* Company */}
        <div>
          <div className="font-display font-semibold mb-4 text-lg" style={{ color: "var(--color-primary)" }}>Company</div>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/our-work" className="hover:text-white transition-colors">Our Work</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>

      {/* A2P SMS disclosure */}
      <div className="border-t border-white/10">
        <div className="container-wide py-4 text-xs text-white/50 leading-relaxed">
          By submitting a form on this website, you consent to receive SMS messages from {config.businessName}. Message &amp; data rates may apply. Reply STOP to opt out, HELP for help. We never sell your number. See our{" "}
          <Link to="/privacy-policy" className="underline hover:text-white/80">Privacy Policy</Link> and{" "}
          <Link to="/terms" className="underline hover:text-white/80">Terms & Conditions</Link>.
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5 text-xs text-white/60 flex flex-col md:flex-row justify-between gap-2">
          <div>© {new Date().getFullYear()} {config.businessName}. All rights reserved.</div>
          <div>Professional Epoxy & Polyaspartic Flooring · {config.state}.</div>
        </div>
      </div>
    </footer>
  );
}
