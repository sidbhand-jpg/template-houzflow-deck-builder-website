import { Link } from "react-router-dom";
import { config } from "@/config";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="text-center px-6">
        <div
          className="font-display text-8xl font-bold mb-4"
          style={{ color: "var(--color-primary)" }}
        >
          404
        </div>
        <h1 className="font-display text-3xl font-bold text-navy mb-4">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Sorry — we couldn't find that page. Try heading back home or give us
          a call directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-8 py-3 rounded-xl text-white font-semibold hover:brightness-110 transition"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Back to Home
          </Link>
          <a
            href={`tel:${config.phoneRaw}`}
            className="px-8 py-3 rounded-xl font-semibold border-2 border-stone-300 text-navy hover:border-stone-400 transition"
          >
            Call {config.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
