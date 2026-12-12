# KAIROX DIGITAL — Website Studio

Responsive multi-page frontend built with HTML, CSS and vanilla JavaScript.

## Live website
https://baketet.github.io/KAIROX-DIGITAL/

## Frontend pages
- index.html — studio homepage
- services.html — service overview
- work.html — internal design concepts, not client case studies
- about.html — studio principles
- project.html — legacy enquiry form that opens an email draft
- builder.html / builder.js — early-access brief form and limited visual concept preview

## Backend foundation (scaffold only)
- `supabase/migrations/202612120001_initial_builder_schema.sql` — projects table, owner-only read policy and server-managed monthly preview quota.
- `supabase/functions/generate-preview/index.ts` — authenticated Edge Function that validates a brief, requests structured website copy from the OpenAI Responses API and saves an unpaid preview project.
- `supabase/config.toml` — Edge Function JWT verification configuration.
- `BACKEND_SETUP.md` — setup instructions, API contract and security boundaries.

The backend code has been added to the repository but has NOT been linked to or deployed to a Supabase project. The public builder page does not yet have login or call the Edge Function. AI generation is therefore not active.

## Security design
- The browser must never receive Supabase service-role/secret keys or the OpenAI API key.
- Edge Function validates the signed-in user's JWT.
- Project creation and payment-state changes are server-only.
- Row Level Security allows owners to read only their own project records.
- No client INSERT/UPDATE/DELETE policies exist for projects.
- AI output is structured text, not executable HTML or JavaScript.
- Payment checkout, verified payment webhooks, source packaging and publishing are not implemented.

## Enquiry handling
The legacy project form opens a pre-addressed email draft. The visitor must review and send it. It does not store enquiries.

## Hosting and deployment
- Static frontend: GitHub Pages
- Repository: https://github.com/Baketet/KAIROX-DIGITAL
- No custom domain connected.

## Honest current status
The public site remains a static frontend prototype. Backend source files are scaffolded but require a Supabase project, database migration, Edge Function deployment, Auth configuration and server-side secrets before AI generation can work. Do not accept real payments or promise secure pay-to-unlock delivery until payment verification and delivery authorization are implemented and tested.
