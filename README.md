# KAIROX — Digital Culture & Discovery

KAIROX is an independent digital publication exploring technology and AI, football culture, and practical digital discovery.

## Live website
https://baketet.github.io/KAIROX-DIGITAL/

## Editorial sections
- `index.html` — publication homepage and featured dispatches
- `tech.html` — technology, AI and digital safety
- `football.html` — football stories and tactical explainers
- `discover.html` — digital tools, skills and online opportunity literacy
- `article-*.html` — individual editorial articles
- `about.html` — publication mission and positioning
- `contact.html` — editorial and business contact
- `editorial.html` — sourcing, originality, corrections and disclosure standards
- `privacy.html` — preliminary privacy notice
- `media.css` / `media.js` — liquid-glass editorial styling and small client-side enhancements

The visual direction intentionally retains the existing premium dark interface: translucent glass panels, soft cyan/blue/violet light, restrained gradients, responsive layouts and subtle motion.

## Publishing and monetization status
The site is a static publication hosted on GitHub Pages. It currently has no user accounts, newsletter, comments, analytics integration, advertising tags, affiliate tracking, payment processing or CMS. No advertising revenue is currently being generated.

Future monetization may include clearly disclosed display advertising, affiliate partnerships, sponsorships and original digital products. These should only be activated after audience validation, policy review and the relevant disclosures.

## Backend scaffold retained but inactive
The repository retains the earlier experimental website-builder backend scaffold:
- `supabase/migrations/202612120001_initial_builder_schema.sql`
- `supabase/functions/generate-preview/index.ts`
- `supabase/config.toml`
- `BACKEND_SETUP.md`

This scaffold is not connected to the public KAIROX publication, has not been deployed to a Supabase project and does not provide live AI generation or payment functionality. The old builder route now redirects to the publication homepage. Do not accept payments or represent the scaffold as a production service.

## Search basics
- `robots.txt` allows public crawling and points to `sitemap.xml`.
- Canonical URLs use the current GitHub Pages address.
- Each editorial page includes a title and description.
- Search Console ownership verification and analytics are not yet configured.

## Development
Plain HTML, CSS and vanilla JavaScript. No build step or paid hosting is required.
