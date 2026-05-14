import { config } from "@/config";
import LeadForm from "@/components/site/LeadForm";
import MapEmbed from "@/components/site/MapEmbed";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 text-white relative overflow-hidden" style={{ backgroundColor: "var(--color-secondary)" }}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
        <div className="relative container-wide">
          <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-primary)" }}>Get in Touch</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">Request a Free Quote</h1>
          <p className="text-white/80 text-xl max-w-2xl">
            Fill out the form and a flooring specialist will call you back within 15 minutes during business hours.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-wide flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <LeadForm variant="full" showEmail showMessage showCity />
          </div>
          <div className="w-full lg:max-w-xs space-y-6">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="font-display font-bold text-navy text-xl mb-2">Contact Details</div>
              {[
                { icon: Phone, label: "Phone", value: config.phone, href: `tel:${config.phoneRaw}` },
                { icon: Mail, label: "Email", value: config.email, href: `mailto:${config.email}` },
                { icon: MapPin, label: "Location", value: config.address, href: undefined },
                { icon: Clock, label: "Hours", value: "Mon–Sat: 7am–6pm", href: undefined },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--color-primary)" }} />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-medium text-navy hover:underline">{item.value}</a>
                    ) : (
                      <div className="font-medium text-navy">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <div className="font-display font-semibold text-navy mb-3">License & Insurance</div>
              <p className="text-sm text-muted-foreground">
                License #{config.licenseNumber}<br />
                $2M General Liability Insurance<br />
                Workers' Compensation Covered
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-wide max-w-4xl">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
