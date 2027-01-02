# FURSIVO

FURSIVO is a global digital-work marketplace. This repository contains the application foundation and product documentation.

## Application stack
- Next.js 16 App Router + TypeScript
- React 19
- Supabase Auth + PostgreSQL
- Supabase SSR cookie sessions
- Vercel for Git-connected preview and production deployments

## Current implementation scope
- Welcome and consent acknowledgement flow
- English, Swahili and French interface strings
- Account registration form with country and calling-code selection
- Email/password authentication integration (staging gate)
- Email confirmation callback
- Login and protected dashboard shell
- Public health and configuration API endpoints
- Profile and immutable consent database migration

The public landing page remains deferred. The MagicPath design project remains a separate design reference and has not been copied over as a production page.

## Local development
1. Use Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local`.
3. Fill in the dedicated FURSIVO Supabase project URL and publishable key.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Verification
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Supabase setup
Create a dedicated FURSIVO Supabase project. Do not reuse EduMatix. Apply the SQL migration in `supabase/migrations`, configure email confirmation and its redirect URL, and add the environment variables to the Vercel Preview environment.

The migration creates a user-owned profile table and an immutable legal-consent record. Row Level Security is enabled. Passwords remain exclusively in Supabase Auth.

Public registration is disabled by default. Set `FURSIVO_STAGING_SIGNUPS_ENABLED=true` only in a protected, non-production Preview environment after reviewing the policy drafts and confirming the dedicated test project is ready. Production registration is explicitly blocked in the code until legal documents have final approved versions.

## Vercel
Import only https://github.com/sirmburu05-boop/fursivo and select the `app/nextjs-foundation` branch for the first preview. Root Directory is the repository root. Build command: `npm run build`. Install command: `npm install`.

Do not connect, alter or redeploy the unrelated EduMatix project.

## Environment variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `FURSIVO_STAGING_SIGNUPS_ENABLED` (Preview only; false by default)

Never commit a real `.env.local`, service-role key or secret key. No Supabase secret key is required by the first client-facing auth flow.

## Current limitations
A successful Vercel deployment is not proof that the backend is configured. The real preview requires a dedicated FURSIVO Supabase project and its public URL/publishable key. Email confirmation requires the Supabase Auth email template to redirect to `/auth/confirm?token_hash={{ .TokenHash }}&type=email`.

Task inventory, membership purchase, referral commissions, wallet ledger, withdrawals, SMS verification and admin tools are not implemented yet. No earnings or live task activity is simulated.