# FURSIVO — Deployment & API Architecture
Version: 1.0
Status: Recommended architecture pending service connections.

## Goal
Move from design-only MagicPath prototypes to a real, version-controlled web application with branch previews, secure backend services, persistent data and testable API endpoints.

## Recommended stack
- Web application: Next.js App Router + TypeScript.
- Hosting and previews: Vercel connected to the FURSIVO GitHub repository.
- Authentication and database: Supabase Auth + PostgreSQL.
- Data access: Supabase Data API protected by Postgres grants and Row Level Security (RLS); server-side Next.js Route Handlers for privileged workflows and business rules.
- UI: carry across the approved FURSIVO design system; do not use design prototypes as production routes until reviewed and integrated.

This stack is a proposal. Vercel and Supabase connections and account/project selection must be completed by the product owner before provisioning services.

## Environments and Git workflow
- GitHub repository: sirmburu05-boop/fursivo.
- Current documentation branch: foundation/product-design-v1.
- Keep main as the intended production branch; do not deploy unfinished prototypes as the public production site.
- Create a dedicated application-development branch from the approved foundation before implementation.
- Vercel should connect to the repository and build every application branch as a preview after the initial project is configured.
- Every pull request should show a unique preview URL; use those URLs for desktop/mobile QA and review.
- Keep preview and production environment variables separate.
- The first Vercel deployment targets the project's production environment; configure the initial project/domain carefully and do not attach the public custom domain until the production release is approved.
- Merge to main only after code review, required checks, staging acceptance and release approval.
- Keep production rollbacks available.

## Initial application scope
1. Public landing page, integrated from the approved design after landing-page approval.
2. Welcome/consent screen and account-details registration flow.
3. Login, email verification and password recovery.
4. Authenticated member shell and dashboard placeholder with honest empty states.
5. Country/language preferences for English, Swahili and French.
6. Health/readiness endpoint to verify the deployed app and backend connection.

## Initial API surface (proposed)
- GET /api/health — application build/version status; never expose secrets.
- GET /api/public/config — supported language list and public country/currency metadata.
- POST /api/profile/complete — validate and persist username, country, calling code and phone metadata after Supabase Auth creates the identity.
- GET /api/profile — current authenticated user's profile only.
- PATCH /api/profile — update permitted profile and preference fields only.
- Task, submission, membership, referral, wallet and withdrawal endpoints are later phases and must be designed around the approved data model and financial controls.

Authentication identity should be handled by Supabase Auth. Passwords must never be stored in application profile tables or logged. Do not create custom password storage.

## Security requirements
- Use server-side Supabase clients with secure cookie/session handling in Next.js App Router.
- Enable RLS on every user-owned or tenant-scoped table. A table must not become publicly readable merely because it exists in the schema.
- Use the publishable key only where intended. Secret/service-role keys must stay server-side and must never use a NEXT_PUBLIC_ prefix.
- Validate all request bodies server-side with schemas; client validation is for UX only.
- Rate limit registration, verification, login, profile updates and any future money-related endpoints.
- Verify authorization on the server for every protected operation.
- Add audit records for consent acceptance, admin operations and financial state transitions.
- Do not store raw passwords, confirmation passwords, access tokens or provider secrets in logs.
- Use idempotency for payment/payout webhooks and future financial operations.
- Build financial ledgers before implementing balances, commissions or withdrawals. Never let the browser set monetary balances.

## Consent and privacy
- Publish complete, versioned Privacy Policy and Terms of Service before enabling public registrations.
- Record terms version accepted, privacy notice version acknowledged, language/locale and trusted UTC timestamp server-side.
- Treat terms acceptance and privacy notice acknowledgement as different consent records.
- Obtain legal review for the initial supported markets and languages.

## Environment variables (names only; values belong in provider dashboards)
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
- SUPABASE_SECRET_KEY (server-only; if privileged server workflows require it)
- Additional mail, SMS, payment and FX credentials only when those providers are selected.
Never commit .env files or credentials. Use separate Vercel Development, Preview and Production values.

## Definition of a real preview
A deployment is considered ready for review only when:
- Vercel reports a successful build and provides a working HTTPS URL.
- The root route renders and refreshes without a 404.
- /api/health returns a successful response.
- The app can reach the intended Supabase project from server-side and browser contexts without exposing secrets.
- Registration can create a real Supabase Auth identity and profile record in a non-production environment.
- Email verification and error states are tested.
- No production money movement is enabled.
- Console, server logs and automated smoke tests show no blocking failures.

## Not yet configured
- Vercel project and GitHub repository connection.
- Supabase project, region, auth settings, database schema and RLS policies.
- Environment variables and secrets.
- Domain and production environment.
- SMTP/email delivery provider and sender-domain verification.
- Country-specific SMS and payment providers.

## Release rule
A visual preview is not a live business platform. A successful deployment is not evidence that authentication, tasks, balances, referrals, payments or withdrawals are operational. Each capability must be implemented and independently tested before being described as working.
