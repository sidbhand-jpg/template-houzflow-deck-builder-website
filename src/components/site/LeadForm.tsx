import { useState } from "react";
import { config } from "@/config";
import { Link } from "react-router-dom";

type Props = {
  variant?: "card" | "full";
  defaultService?: string;
  showMessage?: boolean;
  showEmail?: boolean;
  showCity?: boolean;
};

export default function LeadForm({
  variant = "card",
  defaultService,
  showMessage = true,
  showEmail = false,
  showCity = false,
}: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      if (config.webhookUrl) {
        await fetch(config.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: "lead-form", ...data }),
        });
      }
      await new Promise((r) => setTimeout(r, 400));
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  };

  const wrapClass =
    variant === "card"
      ? "bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 md:p-7"
      : "bg-white rounded-2xl border border-slate-200 p-6 md:p-8";

  return (
    <div className={wrapClass}>
      <div className="mb-5">
        <div className="font-display text-2xl font-bold text-navy">Get a Free Quote</div>
        <div className="text-sm text-muted-foreground mt-1">We'll call back within 15 minutes during business hours.</div>
      </div>

      {status === "success" ? (
        <div className="text-center py-6">
          <div className="text-3xl mb-2">✅</div>
          <div className="font-display font-semibold text-navy text-lg">Quote request received!</div>
          <p className="text-sm text-muted-foreground mt-2">A flooring specialist will be in touch shortly.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <input required name="name" placeholder="Full Name"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400" />
          <input required name="phone" type="tel" placeholder="Phone Number"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400" />
          {showEmail && (
            <input required name="email" type="email" placeholder="Email Address"
              className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400" />
          )}
          <select required name="service" defaultValue={defaultService || ""}
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-400">
            <option value="" disabled>Type of Flooring Project</option>
            {config.services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
            <option value="other">Not Sure — Need Advice</option>
          </select>
          {showCity && (
            <select required name="city" defaultValue=""
              className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-400">
              <option value="" disabled>Your City</option>
              {config.serviceAreas.map((a) => (
                <option key={a.slug} value={a.slug}>{a.name}</option>
              ))}
            </select>
          )}
          <input name="sqft" placeholder="Approx. Square Footage (optional)"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400" />
          {showMessage && (
            <textarea name="message" rows={3} placeholder="Tell us about your project (optional)"
              className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm resize-none focus:outline-none focus:border-blue-400" />
          )}

          {/* A2P SMS consent */}
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" name="smsConsent" value="yes"
              className="mt-0.5 shrink-0 w-4 h-4 rounded accent-blue-600" />
            <span className="text-xs text-muted-foreground leading-relaxed">
              I agree to receive SMS messages from {config.businessName} about my quote and project.
              Message &amp; data rates may apply. Reply STOP to opt out. See our{" "}
              <Link to="/privacy-policy" className="underline" style={{ color: "var(--color-primary)" }}>
                Privacy Policy
              </Link>.
            </span>
          </label>

          {status === "error" && (
            <div className="text-xs text-red-600">Something went wrong. Please call us instead.</div>
          )}

          <button
            disabled={status === "loading"}
            className="w-full py-3.5 rounded-lg text-white font-semibold shadow-md hover:brightness-110 transition disabled:opacity-60"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            {status === "loading" ? "Sending..." : "Get My Free Quote →"}
          </button>
          <p className="text-xs text-center text-muted-foreground pt-1">
            No pressure. We never share your info.
          </p>
        </form>
      )}
    </div>
  );
}
