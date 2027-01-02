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

## Vercel deployment observation — 2027-01-02
- The owner reports that the project deployment-specific URL successfully serves the welcome UI and the health/config endpoints return JSON.
- Working deployment-specific URL observed in the owner's browser: `https://fursivo-8y7fd7d0h-sirmburu05-boop.vercel.app`. This is a unique deployment URL and should be treated as temporary; use Vercel's branch URL after the branch is correctly assigned to Preview.
- The project alias `https://fursivo.vercel.app/welcome` returned a Next.js 404 in the owner's browser. Investigate domain assignment/alias and production vs preview environment; do not promote or attach the unfinished app to a public production domain yet.
- The direct deployment's `/api/health` response reported `status=ok`, `application=fursivo`, `backendConfigured=false`, and `environment=production`.
- The `/api/public/config` endpoint returned English, Kiswahili and French; registrationEnabled=false.
- The owner also tested `?lang=sw`, but the welcome UI still appeared in English. Compare the deployed source commit with current application branch HEAD `5c8a55aa3768c03bb3552a59c8a0da61e5c81128`; latest branch code has request-based locale detection and query-language support.
- Next Vercel dashboard action: set Project Settings → Git → Production Branch to `main` so subsequent commits from `app/nextjs-foundation` become Preview deployments. Do not merge this draft PR or change EduMatix. After changing that setting, trigger a fresh deployment from `app/nextjs-foundation`, confirm Environment=Preview and use its branch-specific URL for QA.
- Once the Preview deployment exists, add the dedicated FURSIVO Supabase URL and publishable key under Preview environment variables only. Keep `FURSIVO_STAGING_SIGNUPS_ENABLED=false` until legal review and a non-production backend test are complete.

## Supabase variables entered in Vercel — 2027-01-02
- Product owner confirms `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `FURSIVO_STAGING_SIGNUPS_ENABLED=false` have been added to the FURSIVO Vercel project for both Production and Preview.
- Values are masked in the owner's screenshot; names and environment scopes are visible.
- Vercel indicates a new deployment is required for the variables to take effect.
- A new documentation commit on `app/nextjs-foundation` is being used to trigger Git-connected deployment; no dashboard Redeploy action is required.
- After the deployment is Ready, test its own `/api/health` endpoint. Expected first check: `backendConfigured=true`, `environment=preview`. This confirms variable availability only; real Supabase Auth connectivity and email confirmation still require separate tests.
- Keep staging signups disabled until the actual backend/auth checks and legal review are complete.

## Supabase connectivity verified from Vercel Preview — 2027-01-02
- Owner tested `/api/health/supabase` on a fresh Preview deployment.
- Supabase Auth responded HTTP 200 and database RPC responded HTTP 200.
- Endpoint result: `status=ok`, `supabaseAuth=reachable`, `database=reachable`.
- Both authentication service and PostgreSQL Data API are reachable from the Vercel Preview server process using the configured publishable key.
- GitHub CI run #48 passed typecheck, lint and production build after adding the live check.
- Supabase database registration gate remains `registration_enabled=false`; Vercel Preview flag remains false.
- Next: configure Supabase Auth Redirect URLs and Confirm signup template, then execute a restricted staging signup test. Built-in SMTP only sends to pre-authorized team addresses; custom SMTP is needed for broader delivery.
