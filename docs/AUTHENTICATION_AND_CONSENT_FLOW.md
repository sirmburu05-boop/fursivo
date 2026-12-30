# FURSIVO — Welcome, Consent & Registration Flow
Version: 1.0
Status: UX prototype built in MagicPath; backend and legal integration not connected.

## Product-owner direction
- Do not show Continue with Google in this initial registration flow.
- Start with a welcome and policy acknowledgement screen.
- Provide working Privacy Policy and Terms of Service reading surfaces.
- A single explicit "Agree & continue" action records acceptance of the Terms of Service and acknowledgement of the Privacy Policy; do not use a separate checkbox in this step.
- Show a language selector preselected to a supported language.
- Initial language targets: English, Swahili and French.
- After the consent action, display the account-details form.
- Primary final action: "Create account".

## Screen 1 — Welcome & consent
### Structure
- FURSIVO emblem and wordmark.
- Two-step progress indicator: 01 Welcome, 02 Your details.
- Heading: "Welcome to FURSIVO".
- Short introduction explaining the digital-work opportunity platform.
- Inline Privacy Policy and Terms of Service links.
- Language selector below the policy text; default to an available browser language (English, Swahili or French), otherwise English. User can change it.
- Primary CTA: "Agree & continue".
- Secondary route for existing users: Log in.

### Consent wording
Suggested English copy:
"Please read our Privacy Policy and Terms of Service. By selecting Agree & continue, you agree to our Terms of Service and acknowledge our Privacy Policy."

The Terms link must open the relevant terms content. The Privacy link must open the privacy notice. Links must remain keyboard accessible and must not be hidden behind a decorative element.

### Legal content status
The MagicPath prototype currently contains short policy previews marked as product drafts. These are not complete legal policies and must not be presented as final. Before enabling real registration:
- Draft complete Privacy Policy and Terms of Service for the operating legal entity and supported markets.
- Obtain legal review for applicable jurisdictions and languages.
- Publish versioned, accessible policy documents.
- Record the exact policy versions and language shown to the user.

### Consent evidence
The backend must create a durable consent event after the user chooses Agree & continue:
- terms_version accepted;
- privacy_notice_version acknowledged;
- language/locale shown;
- UTC timestamp;
- account/session identifier and suitable audit metadata.
Do not rely on a frontend-only state or client-supplied timestamp. Do not conflate acknowledgement of a privacy notice with contractual acceptance of terms.

## Screen 2 — Account details
### Required fields
1. Username.
2. Email address.
3. Country, searchable/selectable and editable.
4. Phone number with country calling code.
5. Password.
6. Confirm password.

### Validation
- Username: prototype currently accepts 3–20 letters, digits, underscores and hyphens. Treat this as a provisional product rule pending confirmation.
- Email: basic client validation for usability; authoritative server validation and verification required.
- Country: must be selected from the supported country data, not arbitrary free text.
- Phone: validate using a maintained international phone-number library and selected country/calling code, not a simple length check in production.
- Password: minimum 8 characters as explicitly requested; apply server-side password policy and secure password hashing.
- Confirmation: must match the password; never store or log the confirmation value.
- Error messages must be localized and associated with their input fields.

### Country suggestion and phone code
- Suggest a country using a reliable country-level device/location signal or configured IP-country lookup. Do not claim actual device location when only browser language is known.
- Always allow the user to search and change the country.
- Do not require precise GPS coordinates for country selection.
- Keep country, currency, language, time zone and phone calling code as separate account attributes.
- Selecting a country should prefill its calling code, while allowing explicit user correction where needed.
- The current MagicPath prototype defaults to Kenya and includes a starter list of approximately 50 countries. It does not yet implement true location detection or the complete ISO country and calling-code dataset. Replace this before production.

### Completion
- CTA: "Create account".
- Current prototype validates the entered fields locally and displays an honest prototype-only success message. It does not create an account or send an email.
- Production integration must create the account server-side, enforce uniqueness and rate limits, initiate email verification, verify/confirm phone as required by market risk and provider support, and handle duplicate accounts and provider errors.
- Do not route the user to the dashboard until the authentication service confirms successful account creation and required verification state.
- Google authentication is intentionally omitted from this first flow. Revisit only if the product owner later requests it.

## Localization
- Current targets: English, Swahili, French.
- Localize headings, policy actions, buttons, field labels, placeholders, country/phone help, password visibility controls, validation, modal content and success/error states.
- Use natural, market-appropriate language rather than literal translation.
- Legal and consent copy needs professional human review in every enabled language.
- Current component includes translated primary headings, policy summaries and field labels; some secondary UI strings still need a complete localization pass before sign-off.
- User preference for language must be stored independently of account country and currency.

## Visual design
- Use FURSIVO forest green, restrained gold and warm ivory.
- Desktop: editorial split layout with a quiet deep-green brand panel and focused form area.
- Mobile: remove the desktop side panel, retain compact brand header and single-column form.
- Clear two-step progress, comfortable field spacing, visible keyboard focus and no unnecessary card/gradient decorations.
- Keep the same typography, button and input language as the approved product design system.

## QA requirements
- Test at 320, 360, 390, 768, 1024, 1280 and 1440 px.
- Verify no horizontal overflow, clipped controls or keyboard traps.
- Test all three languages, long French strings, Swahili text and browser-language fallback.
- Test policy modal opening/closing, keyboard accessibility, consent transition and return navigation.
- Test country searching, country-to-dial-code updates and manual code correction.
- Test all required fields, invalid email, username boundaries, password boundaries, mismatch, valid form and server errors.
- Test screen readers, labels, focus order, reduced motion and WCAG 2.2 AA contrast.
- Confirm no Google CTA is present in this flow.
- Confirm that no account is created until a real backend is connected.
