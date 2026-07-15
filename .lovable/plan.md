## Add a Clients Logo Marquee to the Homepage

Insert a new "Our Clients — Let's Build Together" section on the home page (`src/routes/index.tsx`), placed just above the existing "Ready to transform your operations?" CTA band so the two feel connected.

### 1. Upload the 8 client logos as CDN assets
Using `lovable-assets` from `/mnt/user-uploads/`, create pointers under `src/assets/clients/`:
- `heat-onn.png` (image-181)
- `vinpat.png` (image-182)
- `hvf-agency.png` (image-183)
- `hari-om.png` (image-184)
- `akaal.png` (image-185)
- `creature-industry.png` (image-186)
- `sonar.png` (image-187)
- `gtc.png` (image-188)

For logos that arrive with a dark/black or tinted background (Creature Industry, and any others where the background is visible against the section), run `imagegen--edit_image` with `transparent_background: true` so all 8 render cleanly on the same surface. Others already sit on white/near-white and can be used as-is.

### 2. New section: `ClientsMarquee`
A horizontally auto-scrolling marquee (CSS `@keyframes` translateX, duplicated track for seamless loop, `prefers-reduced-motion` pauses it). Pauses on hover.

- Section background: `bg-surface-tint` (light) to match the alternating homepage rhythm.
- Kicker: `t("home.clients.kicker")` → "TRUSTED PARTNERS"
- Heading: `t("home.clients.h2")` → "Businesses building with EMTEX"
- Sub-lead: short one-liner about partnering across India.
- Marquee row: each logo in a fixed-size tile (`h-20 w-40`, `object-contain`, centered, `grayscale hover:grayscale-0 opacity-80 hover:opacity-100` transition) so mixed color/quality logos look uniform. Tile background `bg-card` with subtle border for logos that would otherwise clash.
- Edge fade masks (left/right gradient overlays) so logos fade in/out at the edges instead of hard-cutting.
- Below the marquee: a centered CTA button "Want to become a client?" → links to `/support#inquiry` (reusing the existing inquiry anchor pattern) with the brand-gradient style used elsewhere.

### 3. i18n keys
Add to `src/lib/i18n.tsx` in `en`, `hi`, `mr`:
- `home.clients.kicker`
- `home.clients.h2`
- `home.clients.lead`
- `home.clients.cta` — "Become a client"
- `home.clients.ctaLead` — short prompt line

### 4. Placement
Insert `<ClientsMarquee />` in `Home()` between the "Why Choose Emtex" section and the CTA band section so the "Become a client" button flows naturally into "Ready to transform your operations?".

### Technical notes
- Marquee implemented with a single flex row containing the logo list rendered twice, animated via a small `@keyframes marquee` block added inline in the section (or a utility in `styles.css`); duration ~35s, `linear`, `infinite`.
- No new dependencies.
- Only `src/routes/index.tsx` and `src/lib/i18n.tsx` are edited; new asset pointers added under `src/assets/clients/`.
