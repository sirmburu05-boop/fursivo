# FURSIVO Visual Design System
Version: 1.0 — proposed design direction
Status: Hybrid premium international + professional marketplace. Brand direction approved; individual tokens and screens remain reviewable.

## Brand idea
Premium confidence with marketplace clarity. The experience should feel established, globally relevant, calm, useful and trustworthy — never like a get-rich-quick scheme or generic AI template.

## Brand palette
| Token | Hex | Use |
|---|---|---|
| Forest 900 | #123B27 | Primary brand, dark surfaces, high-emphasis headings |
| Forest 800 | #14532D | Primary buttons, strong brand surfaces |
| Emerald 700 | #19834A | Links, positive emphasis, interactive states |
| Gold 500 | #D9B52B | Orbit mark, restrained highlight, premium details |
| Gold 100 | #F7F0D4 | Soft gold surface |
| Ivory 50 | #F8F8F3 | Main canvas |
| White | #FFFFFF | Cards and form surfaces |
| Ink 900 | #18271E | Main text |
| Slate 700 | #526158 | Secondary text |
| Slate 500 | #748078 | Muted text |
| Border | #E3E9E1 | Dividers and quiet outlines |
| Surface green | #EFF4EC | Subtle section and icon surfaces |
| Danger | #B42318 | Errors only |
| Success | #187443 | Verified/success states |

Gold is an accent, not a body-text color. Ensure text contrast against its actual background. Do not use green alone to communicate status.

## Typography
- Preferred family: Inter (or an approved locally hosted equivalent); use system sans fallback.
- Display: 56–72 px desktop hero, fluid clamp on smaller screens; weight 600–700; tight tracking; line-height 0.98–1.08.
- H1: one per page, descriptive and specific.
- H2: 36–48 px desktop, 30–36 px mobile.
- H3: 18–24 px.
- Body: 15–17 px, line-height 1.6–1.8.
- UI labels: 11–13 px; never rely on tiny type for essential terms.
- Use tabular numerals for prices, balances and transaction identifiers.

## Layout and spacing
- Content max width: 1240 px; reading width: 680–760 px.
- Desktop page gutters: 40 px; tablet 32 px; mobile 20 px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 px.
- Use a 12-column desktop grid where useful; mobile collapses intentionally to one column.
- Keep vertical rhythm consistent; don't add cards around every paragraph.

## Components
### Buttons
- Primary: forest fill, white text; clear verb-led label.
- Secondary: white/transparent surface with quiet border and forest text.
- Accent: gold fill reserved for a high-confidence CTA on dark forest surfaces.
- Height: 44–52 px; focus-visible ring; disabled/loading states; adequate touch target.
- Never use a button for a navigation link.

### Cards
- White or subtle green surfaces, 1 px border, restrained 16–24 px radius.
- Shadow only for meaningful elevation; no stacked shadows.
- Content should have a real purpose and clear hierarchy.

### Forms
- Labels remain visible; placeholder is not a label.
- Inline validation, helpful instructions, explicit required/optional.
- Keyboard, screen-reader and autofill support.
- Password visibility toggle; password criteria shown before submission.
- Country selection and phone calling code are linked but independently editable.
- Terms agreement requires an explicit action and accessible disclosure.

### Navigation
- Public nav: logo, four or fewer primary links, login, one primary CTA.
- Member area: stable left sidebar on desktop, accessible drawer on mobile.
- Indicate active location and provide clear page titles/breadcrumbs where useful.

### Motion
- 150–220 ms standard transitions; easing should be calm.
- Respect prefers-reduced-motion.
- Avoid parallax or motion that delays content access.

## Imagery and illustration
- Prefer original product UI, real task-context imagery and subtle editorial photography.
- Do not use fake user portraits, fake testimonials, invented usage stats or decorative data visualizations.
- Never display third-party company logos or claim partnerships until authorization is verified.
- The orbit emblem should be a faithful vector redraw of the supplied mark, not an unrelated infinity symbol. Prepare full-color, one-color, light-background and dark-background variants.

## Responsive breakpoints
- Small mobile: 320–374 px
- Mobile: 375–767 px
- Tablet: 768–1023 px
- Desktop: 1024–1439 px
- Wide: 1440 px+
Check at 320, 375, 390, 768, 1024, 1280 and 1440 widths.

## Accessibility and quality
- WCAG 2.2 AA target.
- Semantic landmarks and ordered heading levels.
- Visible keyboard focus and logical tab order.
- Accessible names for icon-only controls.
- Contrast tested for all text and interactive states.
- Error messages programmatically associated with fields.
- No hover-only content.
- No horizontal overflow at any target width.
- Visual QA at mobile, tablet and desktop; test loading, empty, error and success states.
