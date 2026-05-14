# Epoxy & Polyaspartic Flooring — Website Template

A config-driven flooring contractor website built with React + Vite + TypeScript + Tailwind CSS. Industrial grey + electric blue aesthetic. Every client detail lives in one file.

---

## Quick Start

```bash
npm install
npm run dev            # local preview at http://localhost:5173
npm run dev -- --host  # preview on your phone (same WiFi)
npm run build          # production build → /dist folder
```

## Cloudflare Workers Deploy

`wrangler.toml` is pre-configured for Cloudflare Workers static assets.

In Cloudflare Workers & Pages dashboard:
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Output directory:** *(leave blank — wrangler.toml handles it)*

---

## The One File You Edit

**`src/config.ts`** — controls every page, component, and piece of copy on the site.

---

## Config Quick Reference

### Business Identity
```ts
businessName:  "YOUR BUSINESS NAME",   // Update first
phone:         "(000) 000-0000",        // Displayed version
phoneRaw:      "0000000000",            // Digits only for tel: links — must match phone
email:         "hello@yourbusiness.com",
city:          "Your City, ST",
state:         "Your State",
stateShort:    "ST",
address:       "Your Address...",
licenseNumber: "YOUR-LICENSE-NUMBER",
webhookUrl:    "",                      // Paste Make/Zapier/n8n/GHL webhook here
```

### Colors
```ts
colors: {
  primary:   "#2563EB",   // Electric blue — buttons, accents, highlights
  secondary: "#1C2333",   // Industrial charcoal — header, footer, dark sections
}
```
Change both hex values to rebrand the entire site instantly.

### Services (6 included)
Each service auto-creates a card on the homepage and a full page at `/services/[slug]`:
- `epoxy-garage-floors`
- `polyaspartic-coatings`
- `metallic-epoxy`
- `commercial-warehouse-floors`
- `pool-deck-coatings`
- `basement-floor-coatings`

To add/remove a service: add or delete its object from the `services[]` array.

### Service Areas (SEO City Pages)
Each entry auto-creates a full SEO page at `/[slug]`:
```ts
serviceAreas: [
  { slug: "your-city", name: "Your City", county: "Your County" },
]
```
Replace all placeholder entries with your actual service cities.

### Lead Form
The form includes a **square footage field** in addition to the standard fields — useful for flooring quotes. All submissions POST JSON to `webhookUrl`:
```json
{
  "source": "lead-form",
  "name": "...",
  "phone": "...",
  "service": "epoxy-garage-floors",
  "sqft": "600",
  "smsConsent": "yes"
}
```

---

## Pages & Routes

| URL | Page | Notes |
|-----|------|-------|
| `/` | Home | Full conversion homepage |
| `/services/:slug` | ServicePage | Dynamic — one per service |
| `/:city` | CityPage | Dynamic — one per service area |
| `/our-work` | PortfolioPage | Project gallery |
| `/about` | AboutPage | Story + values + stats |
| `/contact` | ContactPage | Quote form + map |
| `/privacy-policy` | PrivacyPolicyPage | A2P-compliant |
| `/terms` | TermsPage | A2P-compliant |

---

## A2P SMS Compliance
- Opt-in checkbox on every form (unchecked by default)
- STOP/HELP instructions in both legal docs and footer
- SMS disclosure bar in footer on every page
- Privacy Policy Section 4 and Terms Section 4 dedicated to 10DLC compliance

---

## Deploying a New Client
1. Duplicate this folder
2. Open `src/config.ts`
3. Update all Business Identity fields
4. Set `colors.primary` + `colors.secondary`
5. Update `services[]` if they don't offer all 6
6. Replace all `serviceAreas[]` with real cities
7. Paste webhook URL
8. Update `legal` dates to today
9. Update `wrangler.toml` name to match the new Cloudflare project name
10. `npm run build` → deploy

**Estimated time: 30–45 minutes per client.**

---

## Tech Stack
React 18 · Vite 6 · TypeScript · Tailwind CSS · React Router v6 · Lucide React · Google Fonts (Space Grotesk + Inter)
