# FURSIVO Decision Log
Version: 1.2
Last updated: 2026-12-29

## D-001 — Membership model
- Decision: One-time membership payment; not recurring.
- Kenya reference price: KES 350.
- Status: Confirmed by product owner.

## D-002 — Launch ambition
- Decision: Design and architect for a global audience from the outset.
- Operational rollout, supported countries, payment rails and legal coverage will be enabled market by market.
- Status: Confirmed direction; market activation remains subject to validation.

## D-003 — Localized membership pricing
- Decision: Convert the KES 350 reference price to local currency using a recorded FX quote, then round to the nearest whole local currency unit.
- Display and charge no decimal places or cents; do not round to tens or hundreds.
- Example: 4,732.49 -> 4,732; 4,732.50 -> 4,733.
- This is a checkout-price rule only. It does not round ledger balances, task rewards, refunds, fees or provider settlement.
- Status: Confirmed by product owner; implementation details in PRICING_CURRENCY_POLICY.md.

## D-004 — Global referral commission ratios
- Decision: Derive global commission percentages from the Kenya reference amounts: Level 1 = 200/350 = 4/7 (57.142857...%); Level 2 = 100/350 = 2/7 (28.571428...%).
- Apply those ratios to the actual eligible paid membership amount in the user's local currency, with exact integer-minor-unit arithmetic and a deterministic remainder policy.
- Status: Percentage basis confirmed by product owner; commissionable base, payout conditions, legal review and ledger remainder policy remain to be finalized.

## D-005 — Multilingual experience and initial languages
- Decision: Initial language targets are English, Swahili and French.
- Localization must convey the same intent naturally in each language and market, not perform literal word-for-word translation.
- Include local terminology, tone, date/number/currency formatting, culturally appropriate examples, accessibility and right-to-left layout where required for future languages.
- Critical legal, payment, safety and account language requires professional human linguistic review before release.
- Status: Initial language selection confirmed; source-language workflow, rollout order and production translation/review remain open.

## D-006 — Visual identity direction
- Decision: Hybrid of premium international brand and professional marketplace.
- Brand qualities: confident, calm, accessible, globally relevant, trustworthy.
- Visual direction: forest green, restrained gold, warm ivory, precise layouts, generous spacing and clear interface hierarchy.
- Status: Direction confirmed by product owner; token values remain proposed until design review.

## D-007 — Free-first onboarding
- Decision: Visitors can create an account and reach the dashboard before being asked to purchase membership.
- Status: Confirmed product direction.

## D-008 — Partnership claims
- Decision: Do not display third-party logos or imply a partnership, authorization or job supply without written evidence and permission.
- Status: Quality and trust requirement.

## D-009 — Landing page prototype
- Decision: Build and review the high-fidelity design in MagicPath before committing production frontend implementation to the GitHub repository.
- Status: In progress. The current landing page is a visual prototype, not a deployed or production-connected site.

## D-010 — Initial welcome and registration flow
- Decision: Registration starts with a Welcome to FURSIVO screen, policy links, a language selector and one explicit Agree & continue action.
- Agree & continue means acceptance of Terms of Service and acknowledgement of the Privacy Policy; no separate checkbox is used in this step.
- After consent, users complete username, email, country, phone/calling code, password and password confirmation, then use a Create account CTA.
- Continue with Google is omitted from this first registration flow.
- Status: UX direction confirmed; MagicPath prototype built. Legal documents and authentication backend are not connected.

## Pending decisions
- Exact member entitlements, guaranteed task quantities and task rates must be validated against contracted, funded work before they are advertised.
- Referral commissionable base, payment conditions, fraud controls, refund/chargeback treatment and payout rules require legal and unit-economics review.
- Country launch sequence, local legal requirements, tax treatment, KYC/AML and supported payout providers remain open.
- Source language, language rollout order and professional review workflow remain open.
- Final logo vector and brand variants require review against the original supplied emblem.
