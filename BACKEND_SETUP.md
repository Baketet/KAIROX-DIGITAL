# KAIROX DIGITAL — backend foundation

## Included in this milestone
- Supabase PostgreSQL schema for customer projects and generation quotas.
- Owner-only project reads via Row Level Security (RLS).
- No browser INSERT/UPDATE/DELETE policy on projects.
- Server-authenticated Edge Function: `generate-preview`.
- OpenAI Responses API integration using strict JSON Schema output.
- Three preview generations per user per calendar month.
- AI output is structured text data, not executable HTML or JavaScript.

## Security boundaries
- Never put Supabase service-role/secret keys or OpenAI API keys in browser code.
- Edge Function validates the caller's Supabase user JWT.
- The server secret key is used only inside the Edge Function.
- Users can read only their own project records.
- Payment and delivery state are server-managed; do not add client update policies.
- Render AI-generated strings with DOM `textContent`, never raw HTML injection.
- Do not claim this is a secure paywall until payment webhooks and delivery authorization are implemented.

## Connect a Supabase project
1. Create a Supabase project.
2. Install Supabase CLI and run `supabase login`.
3. From repository root run `supabase link --project-ref YOUR_PROJECT_REF`.
4. Apply schema with `supabase db push`.
5. Set Edge Function secrets:
   - `SUPABASE_SERVICE_ROLE_KEY` (or current Supabase secret key)
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (select a model available to your API account)
   - `SITE_ORIGIN` (e.g. `https://baketet.github.io`)
6. Deploy with `supabase functions deploy generate-preview`.
7. Configure Supabase Auth redirect URLs for the public site and local development.

Supabase supplies the project URL and API keys to hosted Edge Functions. The function supports the legacy `SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` variables and newer publishable/secret key names as fallbacks.

## API contract
POST `/functions/v1/generate-preview`

Headers: `Authorization: Bearer <user access token>`, `apikey: <publishable key>`, `Content-Type: application/json`.

Body:
```json
{
 "business_name":"BrightPath Cleaning",
 "industry":"Cleaning services",
 "offer":"Home and office cleaning with flexible scheduling.",
 "style":"modern",
 "goal":"Get more customer enquiries",
 "pages":"Three-page business site"
}
```

A successful response contains a project ID, preview data and unpaid status. The owner can subsequently read their saved project through Supabase RLS.

## Not connected yet
No Supabase project is linked or deployed from this repository. The static builder UI does not yet include login or call this function. AI generation remains disabled until the backend and secrets are configured. Failed AI calls currently consume one monthly attempt. Payment checkout, verified webhooks, source packaging and publishing are future milestones.
