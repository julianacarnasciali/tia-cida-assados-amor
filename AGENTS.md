# Assados Tia Cida — Project Rules

- Internal page navigation uses TanStack `<Link>` (the shared `BtnPrimary` accepts a `to` prop for app routes); plain `<a href>` stays reserved for external destinations such as WhatsApp and iFood, so in-app clicks keep SPA behaviour, preloading and cmd-click.
- The seasonal landing lives in `src/components/natal/NatalLanding.tsx` and is rendered by both `/natal` and `/` (the index loader picks it when the hostname equals `NATAL_HOST` in `src/lib/natal-site.ts`), so the campaign subdomain serves it at its root without a second copy; its head comes from `natalHead(url)`.
