import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { config } from "@/config";

const STORAGE_KEY = "gcr_chat_submitted";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [thanks, setThanks] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSubmitted(localStorage.getItem(STORAGE_KEY) === "1");
    const t = setTimeout(() => {
      setBouncing(true);
      setTimeout(() => setBouncing(false), 1100);
    }, 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    setTimeout(() => window.addEventListener("mousedown", onClick), 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setLoading(true);
    setError(null);
    try {
      if (config.webhookUrl) {
        await fetch(config.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: "chat", ...data }),
        });
      }
      localStorage.setItem(STORAGE_KEY, "1");
      setSubmitted(true);
      setThanks(true);
      setTimeout(() => {
        setOpen(false);
        setThanks(false);
      }, 3000);
    } catch {
      setError("Something went wrong. Please call us instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          ref={panelRef}
          className="mb-3 w-[340px] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-fade-up"
        >
          <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: "var(--color-secondary)" }}>
            <div>
              <div className="font-display font-semibold">Chat with Us</div>
              <div className="text-xs text-white/70">Typically reply in 15 minutes</div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white"><X className="w-5 h-5"/></button>
          </div>
          <div className="p-5">
            {thanks ? (
              <div className="text-center py-6">
                <div className="text-3xl mb-2">🎉</div>
                <div className="font-display font-semibold text-navy">Thanks — we'll be in touch shortly.</div>
              </div>
            ) : submitted ? (
              <div className="text-center py-4 text-sm text-muted-foreground">
                We already have your message. We'll be in touch shortly!
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Hi! Tell us about your project and we'll get right back to you.
                </p>
                <input required name="name" placeholder="Your Name" className="w-full px-3 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber" style={{ ['--tw-ring-color' as never]: "var(--color-primary)" }}/>
                <input required name="phone" type="tel" placeholder="Phone Number" className="w-full px-3 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2"/>
                <textarea required name="message" rows={3} placeholder="How can we help?" className="w-full px-3 py-2.5 border border-stone-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2"/>
                {error && <div className="text-xs text-red-600">{error}</div>}
                <button
                  disabled={loading}
                  className="w-full py-2.5 rounded-lg text-white font-semibold text-sm disabled:opacity-60"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-14 h-14 rounded-full text-white shadow-2xl grid place-items-center hover:brightness-110 transition ${bouncing ? "chat-bounce" : ""}`}
        style={{ backgroundColor: "var(--color-primary)" }}
        aria-label="Open chat"
      >
        {open ? <X className="w-6 h-6"/> : <MessageCircle className="w-6 h-6"/>}
      </button>
    </div>
  );
}
