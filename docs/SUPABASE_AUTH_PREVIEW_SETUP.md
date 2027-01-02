# FURSIVO — Supabase Auth Preview Setup
Updated: 2027-01-02

## Current verified state
- FURSIVO Preview application is live on Vercel.
- Vercel Preview environment has the FURSIVO Supabase URL and publishable key.
- `GET /api/health/supabase` returned HTTP 200 from both Supabase Auth and the database RPC.
- `profiles` and `legal_consents` have RLS enabled.
- The database-level registration gate is currently disabled.
- The application Preview registration flag is currently false.
- Do not enable public or production registration.

## 1. Configure redirect URLs
Open the dedicated FURSIVO project, then **Authentication → URL Configuration**.

For the current development cycle, add these to **Redirect URLs**:

```text
https://fursivo-*-sirmburu05-boop.vercel.app/**
http://localhost:3000/**
```

The Vercel wildcard is deliberately restricted to the FURSIVO project deployment prefix and this account slug, rather than allowing every project deployed by the account.

For the production Site URL, use the final canonical FURSIVO domain once the project alias/domain is confirmed to serve the intended production application. Do not use a temporary deployment hash as a permanent Site URL.

The registration server action passes the exact current Vercel deployment URL with `/auth/confirm?next=/dashboard` as `emailRedirectTo` in Preview. The wildcard above allows that per-deployment URL.

Supabase docs:
- Redirect URL configuration: https://supabase.com/docs/guides/auth/redirect-urls
- Vercel preview URL pattern: https://supabase.com/docs/guides/auth/redirect-urls#vercel-preview-urls

## 2. Enable email confirmation
Open **Authentication → Sign In / Providers → Email** (the exact navigation label can vary by dashboard version).

Confirm that email/password authentication is enabled and that **Confirm email** is enabled. We want email verification before the user can sign in.

## 3. Update the Confirm signup email template
Open **Authentication → Emails → Confirm signup**.

The current application callback route expects `token_hash` and `type` query parameters. Replace the confirmation link in the template with the following link. The `RedirectTo` value already contains the current Preview deployment's callback URL and `?next=/dashboard`.

```html
<h2>Confirm your FURSIVO account</h2>

<p>Thanks for joining FURSIVO. Please confirm your email address to complete your account setup.</p>

<p>
  <a href="{{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=email">
    Confirm email address
  </a>
</p>

<p>If you did not request this account, you can safely ignore this email.</p>
```

Important:
- Preserve both `{{ .RedirectTo }}` and `{{ .TokenHash }}`.
- Do not use only `{{ .ConfirmationURL }}` with the current callback route; the app's callback expects a token hash.
- Do not send the verification token or the full confirmation URL to anyone.
- Save the template.

Supabase docs:
- Email templates: https://supabase.com/docs/guides/auth/auth-email-templates
- Password-based Auth / PKCE confirmation: https://supabase.com/docs/guides/auth/passwords

## 4. Email delivery limitation
Supabase's built-in SMTP server is for development only. It restricts delivery to pre-authorized team email addresses, imposes low rate limits that can change, and has no delivery SLA. This may prevent a test message from reaching an arbitrary Gmail address.

For a restricted first smoke test, use an email address already authorized in the Supabase organization. Before any broader user testing, set up a custom SMTP provider with a verified FURSIVO sending domain and appropriate DNS records. Do not add test recipients to the organization merely to bypass this restriction if that would grant them project/team access.

Supabase docs:
- Custom SMTP: https://supabase.com/docs/guides/auth/auth-smtp

## 5. Controlled Preview registration test
Only after URL configuration and the email template are saved:
1. Keep all testing on the Vercel Preview deployment.
2. Set the Vercel Preview environment variable `FURSIVO_STAGING_SIGNUPS_ENABLED=true` (Preview only).
3. Separately enable `app_private.registration_config.registration_enabled` in the dedicated FURSIVO test project for the controlled test window. The database gate is currently false and must be deliberately enabled; never enable it for a production environment.
4. Use a dedicated test mailbox that can receive the message through the configured SMTP provider.
5. Register a test account with test-only details.
6. Verify the email and confirm that the callback redirects to `/dashboard`.
7. Test login, refresh, protected route, and sign-out.
8. Review the created `profiles` and `legal_consents` records and verify that each is associated with the test auth user.
9. Disable the Preview registration flag and database gate again after the smoke test.

Do not use fabricated or real customer data during this test. Do not turn on registration for the public or production site.

## Pass criteria
- A test account can be created only after both independent staging gates are enabled.
- Confirmation email is delivered to the test mailbox.
- The email link opens the matching FURSIVO Preview URL, not a different deployment or project.
- The callback verifies the token hash, establishes the cookie session, and redirects to the dashboard.
- An unauthenticated visitor cannot access the dashboard.
- Profile and consent rows exist exactly once for the test user.
- Login, refresh and sign-out work.
- No production signup is possible.
