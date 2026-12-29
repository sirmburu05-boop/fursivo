# FURSIVO Landing Page — Design Specification
Version: 1.0 — first high-fidelity direction
Status: Draft for visual review; no production implementation yet.

## Objective
Help a first-time visitor understand what FURSIVO is, how legitimate task opportunities work, what is free, what optional membership changes, and how to create an account without pressure or misleading earnings claims.

## Primary audience
People around the world looking for flexible digital task opportunities. The experience must explain country-specific task availability and payout limitations honestly.

## Page sequence
1. Header: emblem and wordmark; How it works, Explore tasks, Membership, FAQs; Log in and Create account.
2. Hero: concise value proposition, supporting copy, Get started free and See how it works. Supporting product-workspace preview must be clearly illustrative, never pretend to show live task counts or earnings.
3. Work categories: representative types of digital work, with availability caveat.
4. How it works: create profile; find eligible task; complete and submit; review and track approved earnings.
5. Task categories: show the initial 11-category taxonomy in a readable, curated grid. No company logos or partnership claims without written authorization.
6. Free vs membership: free access first; one-time membership price with local price quote before checkout. Benefits must be described only after supply and operational commitments are verified.
7. Trust and clarity: transparent task requirements, review process, payment status, country availability and support.
8. FAQ: global availability, free account, task review, withdrawals, membership.
9. CTA: create free account.
10. Footer: company, help, legal, privacy and policy links.

## Copy guardrails
- Say "available opportunities" only when backed by live inventory; otherwise use "explore task categories".
- Do not use "live task feed", "guaranteed tasks", guaranteed income or earnings statistics without verified real-time data and contractual basis.
- Do not imply Amazon, Shopify, Pixelz, Testbirds, Applause, Scale AI or any listed company partners with FURSIVO unless written authorization is verified.
- Clearly disclose that task supply, qualification, payment options and local terms vary by country.
- Membership is one-time, optional and not a guarantee of income or task volume.
- Account creation is free; membership is offered after the user reaches the dashboard.

## Interaction requirements
- Header anchors navigate to actual sections.
- Create account and login CTAs route to future authentication routes; until routes exist, keep these prototype anchors explicitly temporary.
- Mobile menu toggles and closes after selection; Escape closes it; focus behavior reviewed.
- FAQ disclosure supports keyboard and correct aria-expanded state.
- All interactive controls show hover, focus-visible, active and disabled states.
- Reduced-motion preference is respected.

## Acceptance criteria
- Distinct premium-marketplace visual identity consistent with the design system.
- Responsive layout at all agreed widths.
- No fake social proof, partner logo wall, made-up activity or unverifiable claims.
- All visible links have a defined destination.
- No console errors, accessibility blockers, clipped text or horizontal overflow.
- Approved desktop and mobile screenshots captured for visual regression.
