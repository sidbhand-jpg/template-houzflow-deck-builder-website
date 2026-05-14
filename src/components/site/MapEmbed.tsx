import { config } from "@/config";

export default function MapEmbed({ query }: { query?: string }) {
  const q = encodeURIComponent(query || config.city);
  return (
    <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-md">
      <iframe
        title="Service area map"
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        className="w-full h-[400px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
