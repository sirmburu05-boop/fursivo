# FURSIVO Design & Engineering Quality Gates
Version: 1.0

## Delivery sequence
1. Product discovery and risk decisions.
2. Brand identity and design tokens.
3. Full sitemap and user-flow maps.
4. Low-fidelity wireframes for every page and key state.
5. High-fidelity responsive design.
6. Design review and explicit approval.
7. Frontend implementation in isolated feature branches.
8. Functional, accessibility, responsive and visual QA.
9. Backend/API integration.
10. Security, financial and operational QA.
11. Staged release and monitoring.

## Design review checklist
- Is the purpose of the page immediately clear?
- Is there one obvious primary action?
- Are hierarchy, spacing, typography and alignment consistent?
- Are labels and instructions specific rather than generic?
- Does the screen communicate real states and real data only?
- Are trust, pricing, eligibility and risks explained at the decision point?
- Does the mobile layout feel intentionally designed rather than compressed?
- Are empty, loading, error, success, disabled and validation states designed?
- Are interactions keyboard accessible and touch friendly?
- Is motion purposeful and reduced-motion aware?
- Are all third-party brand marks and claims authorized?

## Frontend engineering checklist
- Reusable tokens and components; avoid one-off styling drift.
- Semantic HTML and accessible names.
- No dead buttons, fake links or decorative controls pretending to work.
- Form validation on client and server; clear field-level errors.
- Loading, retry, empty and error handling for every async flow.
- Responsive checks at agreed breakpoints and real device widths.
- No console errors, hydration warnings or broken asset requests.
- No hard-coded secrets, credentials or sensitive customer data.
- No unverified claims, fake activity, fabricated reviews or placeholder statistics in production.
- Stable, documented routes and predictable state management.
- Type checking, linting, unit tests and production build must pass.

## Financial and account safety gates
- Client cannot set their own balance, membership status, task reward or referral commission.
- Payment activation occurs only after verified server-to-server provider confirmation.
- Idempotency for payment, task approval, referral qualification and payout webhooks.
- Immutable double-entry or equivalently auditable ledger; explicit pending/approved/available/paid/reversed states.
- Withdrawal eligibility and limits checked server-side.
- Country, currency and payment method eligibility checked server-side.
- Admin actions are permissioned and audited.
- Fraud controls for duplicate accounts, self-referrals, referral rings, fake task evidence and payment reversals.
- Clear refund, dispute, suspension and appeal procedures.

## Testing pyramid
- Unit: pricing, currency formatting, auth validation, referral attribution and ledger calculations.
- Integration: payment webhooks, task lifecycle, identity verification and payout provider.
- End-to-end: registration, Google completion, task submission, membership purchase, referral qualification and withdrawal.
- Accessibility: automated scans plus keyboard and screen-reader review.
- Visual regression: desktop/tablet/mobile snapshots for approved screens.
- Security: dependency scanning, secret scanning, authorization tests and threat review.
- Release smoke tests: critical user journeys on staging.

## Git workflow
- Keep main releasable.
- Use focused feature branches and small commits.
- Pull requests must describe scope, screenshots, tests, risks and rollback.
- Require CI checks and review before merge.
- Never commit secrets, production user data or payment credentials.
- Do not replace existing project files without inspecting them first.
