# FURSIVO — Vercel Preview Setup
Status: Manual dashboard connection required; Vercel ChatGPT authorization is not required for this route.

## Important separation
Import only the FURSIVO repository. Do not change, reconnect, redeploy or alter the unrelated EduMatix Vercel project.

## Import project
1. Sign in to the existing Vercel account in the browser.
2. Select **Add New → Project** (or **Create New → Project**).
3. Choose the GitHub repository **sirmburu05-boop/fursivo**.
4. Select the branch **app/nextjs-foundation** for the first development preview.
5. Project name: **fursivo** (or a clearly FURSIVO-specific preview name).
6. Framework: Next.js. Root directory: repository root.
7. Install command: `npm install`.
8. Build command: `npm run build`.
9. Do not assign the production domain to this preview.
10. Deploy and retain the generated HTTPS preview URL.

If the repository is not shown, use Vercel's Git provider settings to grant repository access to FURSIVO only. Do not give broader permissions than necessary.

## Supabase project created
- Organization: Auravia Labs Org
- Project: `fursivo`
- Project ref: `cwgfozralxgzhsbfedrp`
- Region: Mumbai (`ap-south-1`)
- API URL: `https://cwgfozralxgzhsbfedrp.supabase.co`
- Publishable key: obtain from the Supabase project's API Keys screen (use the `sb_publishable_...` key, not the legacy `anon` key).
- Database migrations `fursivo_identity_and_consent` and `fursivo_registration_gate` are applied. The registration gate is intentionally disabled.

## Environment variables
Add these to the Vercel **Preview** environment only:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SITE_URL` is not required for Preview: the app uses Vercel's deployment-specific `VERCEL_URL` automatically for email-confirmation callbacks. Set `NEXT_PUBLIC_SITE_URL` later in Production to the final canonical FURSIVO domain.
- `FURSIVO_STAGING_SIGNUPS_ENABLED` = `false` initially

Do not add a Supabase secret/service-role key to a public environment variable. The first auth flow does not require it.

## Supabase Auth settings
FURSIVO Supabase project already exists: `cwgfozralxgzhsbfedrp`.
- In Authentication → URL Configuration, set the Site URL to the intended canonical FURSIVO domain (for now `https://fursivo.vercel.app`; this is a fallback only).
- Add `https://*-sirmburu05-boop.vercel.app/**` to the allowed redirect URLs for Vercel deployment previews.
- Add `http://localhost:3000/**` for local development.
- The registration server action uses Vercel's automatically injected `VERCEL_URL` on Preview deployments, so the confirmation email is returned to the exact Preview deployment being tested.
- Add the exact final production callback path after the production domain is approved.
- Configure the confirmation-email template to send the token hash to `/auth/confirm`, following the current Supabase Auth email-template guidance.
- Confirm email verification is enabled.
- Apply and test the FURSIVO profile/consent migration.
- Run Supabase security advisors and review any findings.

## Staging registration
Only after a dedicated FURSIVO test project and legal draft acknowledgement workflow have been checked, set `FURSIVO_STAGING_SIGNUPS_ENABLED=true` in Preview. This only allows test-account sign-up on non-production deployments; the code still blocks production sign-ups.

## Preview smoke tests
- Visit the preview root. It should redirect to `/welcome`.
- Change the welcome language between English, Swahili and French.
- Open both policy draft links and confirm they are clearly marked as drafts.
- Click Agree & continue and confirm language is retained at `/register`.
- Try country options and verify the phone calling code changes with country.
- Try invalid email, invalid phone, password under 8 characters and mismatched confirmation.
- With registration disabled, confirm the user receives the localized disabled notice.
- Check `/api/health` and `/api/public/config`.
- Only after the Supabase project is configured, test a test account, confirmation email, login, protected dashboard and sign-out.

## Release rule
A Vercel deployment is a working preview only after its build succeeds. It is not a production launch and does not make tasks, memberships, referrals, earnings or withdrawals operational.
