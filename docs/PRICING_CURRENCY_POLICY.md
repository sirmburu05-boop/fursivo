# Localized Currency & Pricing Policy
Version: 1.0 (working rule)

## Commercial rule
Membership is a one-time purchase. Kenya reference price is KES 350. For another country, calculate the equivalent local-currency amount from the configured KES reference price using a trusted FX rate, then round upward using the magnitude bands below.

## User-approved upward rounding
This is ceiling-based pricing, not conventional nearest rounding:

| Raw converted local amount | Display/charge price increment | Example |
|---|---:|---:|
| 1,000 and above (four or more integer digits) | 100 | 4,732 → 4,800 |
| 10 through 999 (two or three integer digits) | 10 | 473 → 480 |
| 1 through 9 (one integer digit) | 5 | 4 → 5 |

Formula for positive integer local-currency amount x:
- x >= 1000: ceil(x / 100) * 100
- 10 <= x < 1000: ceil(x / 10) * 10
- 0 < x < 10: ceil(x / 5) * 5

Examples:
- 4,732 → 4,800
- 4,801 → 4,900
- 473 → 480
- 472 → 480
- 44 → 50
- 4 → 5

For currencies with minor units or non-integer converted values, define the currency's valid payment precision first. Apply the magnitude rule to the positive whole-unit amount after a documented conversion/precision step. Never silently discard fractional values. Zero and negative prices are invalid for a membership checkout.

## Account display currency
- Suggest a country using browser/device locale or permitted location inference, but let the user confirm or change it.
- Set the account's default display currency from the selected country and the platform's supported-country configuration.
- Store country, currency code (ISO 4217), currency exponent, locale and payment rail separately.
- A user changing their country must not silently rewrite historical transactions or ledger entries.
- Where a country has multiple currencies or payment methods, make the supported choice explicit.

## FX and price quote integrity
- Use a reputable FX data provider and retain provider, rate, source currency, target currency, timestamp and quote identifier.
- Cache rates only within a defined freshness window. Record the FX rate and rounded price used for every checkout quote.
- Display the quote expiry before checkout; refresh and reconfirm if expired.
- The checkout amount must be generated and validated server-side. Never trust a client-submitted amount or currency.
- If FX is unavailable or stale, do not invent a price. Show that localized pricing is temporarily unavailable and offer a safe retry.
- Reconcile provider settlement, fees, refunds and chargebacks separately from the customer-facing rounded price.

## Critical accounting distinction
Rounding is a customer-facing membership pricing policy only. Do NOT round:
- task rewards,
- approved worker earnings,
- referral commission calculations,
- ledger balances,
- refunds,
- provider fees,
- exchange settlement,
- payout amounts.

Store monetary values as integer minor units (or a rigorously specified decimal representation where a currency requires it), with an explicit ISO currency code. Never use binary floating-point for money. Every ledger entry must be immutable and traceable. Conversion between currencies must create a recorded FX transaction with rate and timestamp; do not mutate the original amount.

## Tests required
- Unit tests for every boundary: 4.99, 5, 9, 10, 99, 100, 999, 1,000, 4,732.
- Tests for currencies with zero, two and three minor-unit exponents.
- Tests for FX quote expiry, unavailable rates, provider failure and currency changes.
- Tests proving ledger balances and task/referral amounts are not rounded by the membership pricing function.
