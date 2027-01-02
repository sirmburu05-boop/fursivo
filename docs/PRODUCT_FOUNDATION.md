# FURSIVO — Product Foundation
Version: 1.0 (working foundation)
Status: Direction agreed; details remain subject to design and validation.

## Brand
- Name: FURSIVO
- Positioning: A global marketplace connecting people with legitimate, clearly described digital task opportunities.
- Tagline: “Work from anywhere. Earn through opportunity.”
- Personality: professional, accessible, trustworthy, international and opportunity-focused.
- Identity: green-and-gold orbit emblem. Preserve the supplied original mark as the source asset; refine vector geometry and color variants only after visual approval.

## Product principles
1. Trust before conversion: explain how work, review, earnings, membership and withdrawals function.
2. No fabricated supply: show only real, funded, currently available tasks.
3. Honest earnings language: never imply guaranteed income or guaranteed task volume unless an enforceable, funded operational commitment exists.
4. Free access first: users can register and reach the dashboard before being asked to buy membership.
5. Explain before asking: show price, requirements, eligibility, review rules and withdrawal conditions before commitment.
6. International by design: country-aware onboarding, local currencies, accessible language, time zones and payment methods.
7. Accessible, responsive and fast: keyboard support, semantic HTML, clear focus, readable contrast and mobile-first layouts.
8. Auditable money movement: immutable ledger entries, explicit states and reconciliations.

## Agreed business direction
- Launch ambition: global.
- Membership: one-time fee, not recurring.
- Kenya reference price: KSh 350.
- Other-country membership prices: equivalent local-currency value, rounded upward according to docs/PRICING_CURRENCY_POLICY.md.
- Free plan: starter tasks; proposed minimum withdrawal KSh 5 equivalent in the account currency. Exact country rules and payment rails require validation.
- Member plan: expanded task catalogue and higher-value opportunities. Proposed task counts, rates and availability are not approved promises until supply, funding and operational capacity are verified.
- Referrals: two personal links (readable username and opaque random token); referral attribution must be tamper-resistant and recorded at signup. Proposed L1 reward KSh 200 and L2 reward KSh 100 only after qualifying paid membership; minimum referral withdrawal KSh 500 equivalent. These are proposed commercial rules pending legal, fraud and unit-economics review.
- Referral landing pages: each member may have a public page with controlled, safe customization and CTA attribution.
- Admin: role-based operations for users, tasks, reviews, payments, withdrawals, memberships, referrals, content and audit logs.

## User journeys
### Public visitor
Landing page → how it works / task categories / pricing / trust FAQs → email or Google registration → profile completion → dashboard.

### Email registration
Email → username → country (device locale suggestion, user-confirmed) → phone with country calling code → password (minimum 8 characters) → password confirmation → terms acceptance action → verification → dashboard.

### Google registration
Google OAuth → collect missing username, country and phone → terms acceptance → verification as required → dashboard. Do not treat Google authentication as consent to terms.

### Worker
Dashboard → task discovery → task details and eligibility → accept/start → submit evidence → review → approved/rejected with reason → ledger posting → withdrawal eligibility → payout tracking.

### Membership
Dashboard education → compare free/member benefits → localized one-time price and terms → payment provider checkout → verified webhook → membership activation → member task access. Never activate membership from a client-side success redirect alone.

### Referral
Personal landing page or direct referral URL → signup attribution captured → qualification and anti-fraud checks → membership payment confirmed → commission becomes payable according to published rules → referral wallet → withdrawal.

## Information architecture
### Public
- Home
- How it works
- Explore task categories
- Membership
- Trust & safety
- FAQ
- Contact/support
- Terms of service
- Privacy notice
- Cookie notice
- Earnings, task and withdrawal disclosures

### Authentication
- Entry choice: Continue with email / Continue with Google
- Email login
- Registration
- Google profile completion
- Email/phone verification
- Forgot/reset password
- Terms acceptance record

### Member workspace
- Overview
- Find tasks
- Task details
- My tasks / submissions
- Earnings & wallet
- Withdrawals
- Membership
- Referrals
- Referral landing-page editor and preview
- Notifications
- Profile & security
- Help/support

### Admin workspace
- Overview and operational health
- Members and verification
- Task catalogue and task funding
- Submission review and disputes
- Membership payments and entitlements
- Wallet ledger and reconciliation
- Withdrawal queue and payout reconciliation
- Referral attribution, fraud controls and commissions
- Landing-page moderation/content controls
- Support and announcements
- Roles, permissions and audit log
- Configuration and country/payment settings

## Task taxonomy (initial proposed 11 categories)
1. Data entry
2. Web research
3. Transcription
4. Image labelling
5. AI data annotation
6. Website testing
7. App/digital product testing
8. Product listing and catalogue quality
9. Content moderation
10. Survey and consumer research
11. Data verification and categorization

Task availability must be based on actual contracts, licensed platforms, client work or independently funded FURSIVO projects. A company name or logo must not be used to imply partnership, authorization or job supply without written permission and evidence.

## Design direction — initial, not final
- Primary: deep forest green.
- Accent: warm gold, used sparingly.
- Canvas: warm off-white / soft neutral.
- Typography: highly legible modern sans-serif; expressive display scale only for key headings.
- Visual language: precise grid, generous spacing, quiet borders, purposeful motion, restrained radii and real product UI imagery.
- Avoid: generic AI gradients, excessive glassmorphism, meaningless statistics, fake testimonials, invented partner logo strips, decorative charts with no data, overused pill cards and unsubstantiated claims.

## Non-functional requirements
- Responsive from small mobile through wide desktop.
- WCAG 2.2 AA target.
- Core Web Vitals and image/font performance budgets to be set during implementation.
- Secure authentication, authorization and session handling.
- Server-side validation and rate limits.
- Privacy by design and data minimization.
- Audit trails for admin actions and money movement.
- Automated unit, integration, end-to-end, accessibility and visual regression tests.
- CI must block merge on failing required checks.

## Open decisions
- Legal entity, operating jurisdictions, licenses and tax obligations.
- Actual client/task supply and written partner permissions.
- Payment providers and country coverage.
- Exact free/member task entitlements and evidence of sustainable task supply.
- Referral program legal classification, fraud prevention and unit economics.
- KYC/AML and sanctions obligations where applicable.
- Dispute, refund, chargeback and payout policies.
- Supported languages and initial country rollout sequence.
