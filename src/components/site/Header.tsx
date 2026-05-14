import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { config } from "@/config";
import { NavLink } from "@/components/NavLink";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <span
      className="grid place-items-center w-10 h-10 rounded-lg transition-colors"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Flooring layers SVG */}
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white">
        <rect x="3" y="14" width="18" height="3" rx="1" fill="currentColor" opacity="0.5"/>
        <rect x="3" y="10" width="18" height="3" rx="1" fill="currentColor" opacity="0.75"/>
        <rect x="3" y="6" width="18" height="3" rx="1" fill="currentColor"/>
      </svg>
    </span>
    <span className="font-display font-semibold text-white text-lg leading-tight tracking-tight">
      {config.businessName}
    </span>
  </Link>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAcc, setMobileAcc] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "shadow-xl" : ""}`}
      style={{ backgroundColor: scrolled ? "var(--color-secondary)" : "transparent" }}
    >
      <div className="container-wide flex items-center justify-between h-20">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium flex items-center gap-1">
              Services <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === "services" && (
              <div className="absolute top-full left-0 pt-3">
                <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 p-3 w-[460px] grid grid-cols-2 gap-1">
                  {config.services.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="p-3 rounded-lg hover:bg-slate-50 group"
                    >
                      <div className="font-display font-semibold text-navy group-hover:text-blue-600 transition-colors text-sm">
                        {s.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{s.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Areas dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("areas")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium flex items-center gap-1">
              Service Areas <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === "areas" && (
              <div className="absolute top-full left-0 pt-3">
                <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 w-72 flex flex-wrap gap-2">
                  {config.serviceAreas.map((a) => (
                    <Link
                      key={a.slug}
                      to={`/${a.slug}`}
                      className="px-3 py-1.5 text-sm rounded-full border border-slate-200 text-navy hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      {a.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/our-work" className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium">Our Work</NavLink>
          <NavLink to="/about" className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium">About</NavLink>
          <NavLink to="/contact" className="px-4 py-2 text-white/90 hover:text-white text-sm font-medium">Contact</NavLink>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={`tel:${config.phoneRaw}`}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            {config.phone}
          </a>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Free Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10" style={{ backgroundColor: "var(--color-secondary)" }}>
          <div className="container-wide py-4 space-y-1">
            <button
              className="w-full text-left flex justify-between items-center text-white py-3 font-medium"
              onClick={() => setMobileAcc(mobileAcc === "s" ? null : "s")}
            >
              Services <ChevronDown className={`w-4 h-4 transition ${mobileAcc === "s" ? "rotate-180" : ""}`} />
            </button>
            {mobileAcc === "s" && (
              <div className="pl-4 space-y-2 pb-2">
                {config.services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="block text-white/80 hover:text-white py-1 text-sm">
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
            <button
              className="w-full text-left flex justify-between items-center text-white py-3 font-medium border-t border-white/10"
              onClick={() => setMobileAcc(mobileAcc === "a" ? null : "a")}
            >
              Service Areas <ChevronDown className={`w-4 h-4 transition ${mobileAcc === "a" ? "rotate-180" : ""}`} />
            </button>
            {mobileAcc === "a" && (
              <div className="pl-4 flex flex-wrap gap-2 pb-2">
                {config.serviceAreas.map((a) => (
                  <Link key={a.slug} to={`/${a.slug}`} className="px-3 py-1.5 rounded-full border border-white/20 text-white/90 text-sm hover:border-white/50 transition">
                    {a.name}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/our-work" className="block text-white py-3 font-medium border-t border-white/10">Our Work</Link>
            <Link to="/about" className="block text-white py-3 font-medium border-t border-white/10">About</Link>
            <Link to="/contact" className="block text-white py-3 font-medium border-t border-white/10">Contact</Link>
            <div className="pt-3 flex flex-col gap-2 border-t border-white/10">
              <a href={`tel:${config.phoneRaw}`} className="px-4 py-3 rounded-lg text-center text-white border border-white/30 flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> {config.phone}
              </a>
              <Link to="/contact" className="px-4 py-3 rounded-lg text-center text-white font-semibold" style={{ backgroundColor: "var(--color-primary)" }}>
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
