# FURSIVO Application Implementation Status
Updated: 2027-01-02

## Repository and branch
- Repository: sirmburu05-boop/fursivo
- Application branch: app/nextjs-foundation
- Draft PR: #1 targeting main
- Main has not been merged or deployed by this work.
- EduMatix is unrelated and must remain untouched.

## Implemented in the application branch
- Next.js 16 App Router and TypeScript project scaffold.
- FURSIVO brand component and responsive authentication layout.
- Welcome/consent step with Privacy Policy and Terms of Service links.
- Initial interface languages: English, Swahili and French.
- Language preference persistence in browser storage for this flow.
- Account registration form with username, email, country, calling code, phone, password and confirmation.
- Country suggestion derived from browser locale region, with manual selection. This is not precise geolocation.
- International phone parsing and possible-number validation via libphonenumber-js.
- Server-side registration validation and Supabase Auth sign-up.
- Email verification callback route.
- Email/password login.
- Protected dashboard shell and local sign-out.
- Request-scoped Supabase SSR clients and Next.js proxy session refresh.
- GET /api/health and GET /api/public/config.
- Draft Privacy Policy and Terms pages clearly marked as incomplete.
- SQL migration for profiles, immutable legal consent events, RLS and auth user trigger.
- Registration staging flag; production is hard-blocked in application code.
- CI workflow for typecheck, lint and production build.

## Not yet verified
- GitHub Actions run #26 passed: dependency install, TypeScript typecheck, ESLint and production Next.js build.
- No Vercel preview URL exists yet; user account 2FA verification is blocking the Vercel import/deployment step.
- Dedicated Supabase project `fursivo` exists in Auravia Labs Org (`cwgfozralxgzhsbfedrp`), region `ap-south-1` (Mumbai).
- Both identity/consent and registration-gate migrations have been applied. Supabase security/performance/health checks completed; no security findings. One informational unused-index notice remains.
- Email verification template and redirect allow-list have not been configured.
- No real test account has been created.
- Phone/SMS verification provider is not selected.
- Responsive browser QA and accessibility audit remain pending.

## Explicitly out of scope at this stage
- Public landing page implementation (deferred by product owner).
- Google sign-in (omitted by product owner).
- Tasks, task submissions, client supply, memberships/payment processing.
- Referral commissions, wallet, ledgers and withdrawals.
- Admin portal and referral landing-page builder.

## Safety defaults
- Registration is disabled unless FURSIVO_STAGING_SIGNUPS_ENABLED=true on a non-production deployment.
- Production deployments are blocked from using the staging sign-up path.
- Legal document versions are explicitly draft-only and cannot be used for public launch.
- Passwords are handled only by Supabase Auth; application profile rows do not contain passwords.
- The consent table is read-only to authenticated clients; a database trigger records consent.
