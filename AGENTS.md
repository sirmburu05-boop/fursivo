# FURSIVO engineering guide

## Product principles
- Preserve the approved FURSIVO visual identity: forest green, restrained gold, warm ivory.
- Build the real application from reusable, accessible components. Do not copy MagicPath generated files wholesale into production.
- The public landing page is intentionally deferred; do not recreate or change its design until requested.
- Initial interface languages are English, Swahili and French. Localize meaning naturally, not word-for-word.
- Do not show Google sign-in in the initial registration flow.
- Never fabricate tasks, partner relationships, reviews, user counts, earnings or live analytics.

## Security
- Use Supabase Auth for identity; never store passwords in application tables.
- Use @supabase/ssr with request-scoped cookie clients for server rendering.
- Never expose Supabase secret/service-role keys in browser code or NEXT_PUBLIC variables.
- Enable RLS on every exposed table. A signed-in role is not sufficient authorization; constrain records to auth.uid().
- Treat user_metadata as user-editable and never use it for authorization.
- Validate all untrusted input on the server. Browser validation is only for usability.
- Keep legal consent and financial events immutable and auditable.
- Do not enable public registration until complete, reviewed Privacy Policy and Terms of Service are published.
- Do not implement money movement, balances, referrals or payouts without an approved ledger design.

## Workflow
- Work on feature branches. Keep main releasable.
- Run npm run typecheck, npm run lint and npm run build before proposing a merge.
- Never commit secrets, local environment files or real user data.
- Add or update tests when behavior changes.
- Keep README and docs aligned with implementation.