# FURSIVO Decision Log
Version: 1.0
Last updated: 2026-12-29

## D-001 — Membership model
- Decision: One-time membership payment; not recurring.
- Kenya reference price: KSh 350.
- Status: Confirmed by product owner.

## D-002 — Launch ambition
- Decision: Design and architect for a global audience from the outset.
- Operational rollout, supported countries, payment rails and legal coverage will be enabled market by market.
- Status: Confirmed direction; market activation remains subject to validation.

## D-003 — Localized membership pricing
- Decision: Convert the Kenya reference price to the local currency equivalent and round upward by magnitude.
- Four or more integer digits: upward to next 100.
- Two or three integer digits: upward to next 10.
- One integer digit: upward to next 5.
- This policy applies to membership checkout pricing only, not earnings, referral commissions or ledger balances.
- Status: Confirmed by product owner; detailed implementation rules in PRICING_CURRENCY_POLICY.md.

## D-004 — Visual identity direction
- Decision: Hybrid of premium international brand and professional marketplace.
- Brand qualities: confident, calm, accessible, globally relevant, trustworthy.
- Visual direction: forest green, restrained gold, warm ivory, precise layouts, generous spacing and clear interface hierarchy.
- Status: Confirmed by product owner; token values remain proposed until design review.

## D-005 — Free-first onboarding
- Decision: Visitors can create an account and reach the dashboard before being asked to purchase membership.
- Status: Confirmed product direction.

## D-006 — Partnership claims
- Decision: Do not display third-party logos or imply a partnership, authorization or job supply without written evidence and permission.
- Status: Quality and trust requirement.

## D-007 — Landing page prototype
- Decision: Build and review the high-fidelity design in MagicPath before committing production frontend implementation to the GitHub repository.
- Status: In progress. The current landing page is a visual prototype, not a deployed or production-connected site.

## Pending decisions
- Exact member entitlements, guaranteed task quantities and task rates must be validated against contracted, funded work before they are advertised.
- Referral commission conditions, legal classification, fraud controls and payout rules require legal and unit-economics review.
- Country launch sequence, local legal requirements, tax treatment, KYC/AML and supported payout providers remain open.
- Final logo vector and brand variants require review against the original supplied emblem.
