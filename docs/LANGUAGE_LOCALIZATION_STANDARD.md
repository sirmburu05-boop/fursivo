# FURSIVO Language & Localization Standard
Version: 1.1
Status: Initial launch languages confirmed; production readiness is gated by linguistic and UI review.

## Initial language scope
The product owner has confirmed these three initial languages:
1. English
2. Swahili
3. French

These are the initial supported-language targets for product design and localization planning. This decision does not mean translations are already complete or production-approved. Each language must pass the quality gates below before being presented as fully supported. Additional languages can be added without redesigning the platform.

The source-language workflow and rollout order between the three languages remain to be finalized.

## Product principle
FURSIVO is localized, not merely translated. Every language version must communicate the same product meaning, trust level, user rights, requirements and calls to action in natural language that makes sense to its intended audience.

## What localization includes
- Natural, idiomatic writing by people fluent in the target language and familiar with the target market.
- Local vocabulary for work, tasks, earnings, membership, referrals, verification, withdrawals and support.
- Tone and formality appropriate to the audience; avoid awkward literal translations and imported idioms.
- Locale-correct dates, times, number grouping, currency symbols, currency names and plural forms.
- Country-aware examples, help content and payment terminology without stereotyping.
- Correct text expansion, line wrapping, typography and accessibility for each script.
- Right-to-left layout support for languages that require it; mirroring must be semantic, not indiscriminate (e.g. logos, numbers and some icons may remain unmirrored).
- Search, filtering, validation, notifications, emails, error messages, FAQs, legal documents and transactional receipts must all be included in localization scope.

## Content and translation workflow
1. Maintain one source-language content catalogue with stable message keys and context notes.
2. Include the intent, audience, screen location, character constraints and examples for ambiguous strings.
3. Have a professional translator or native-language specialist produce a culturally natural adaptation.
4. Have a second reviewer check meaning, tone, terminology and market suitability.
5. Require legal review for terms, privacy, consent, payment, membership, earnings, referral and consumer-protection content in each market.
6. Test the translated UI in context, including mobile layouts, long labels, forms, errors and assistive technologies.
7. Version all content and retain an audit trail for changes across languages.

## Engineering requirements
- Use a standard internationalization library and message catalogue; do not hard-code user-facing strings into components.
- Store user language preference separately from country, currency and time zone.
- Detect a suggested language from browser/device settings, but let the user choose and change it.
- Persist the user's language choice across sessions and account devices.
- Use locale-aware formatting APIs for dates, numbers and currencies.
- Support language fallback when a translation is missing; never render raw translation keys.
- Keep content separate from layout and avoid concatenating translated fragments to form sentences.
- Support pluralization, gender/grammatical variants where needed, and interpolation safely.
- Ensure language changes do not change account country, payment currency or legal jurisdiction automatically.
- Include RTL layout tests and script/font coverage for every enabled RTL language.

## Quality gates
- No machine-only translation for legal, financial, consent or safety-critical content.
- Native-language review before a language is marked production-ready.
- No truncation, overflow, broken glyphs, mixed-direction punctuation or inaccessible language controls.
- Every page and transactional state must have approved localized content before the language is enabled.
- Track translation coverage and prevent incomplete languages from being advertised as fully supported.

## Open decisions
- Source language and terminology glossary.
- Rollout order for English, Swahili and French.
- Translation management workflow and reviewer responsibilities.
- Market-specific legal and support review.
