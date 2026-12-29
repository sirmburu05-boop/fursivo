# Localized Currency & Pricing Policy
Version: 2.0
Status: Product-owner direction confirmed; operational details require payment-provider validation.

## 1. Membership price
- Membership is a one-time purchase.
- Kenya reference price: KES 350.
- For each supported country, convert the KES reference price using a configured, timestamped FX quote.
- Display and charge a whole-unit local-currency amount: no decimal places and no cents in the customer-facing price.
- Round to the nearest whole major currency unit (standard nearest-integer rounding, not upward ceiling). A fractional result below .5 rounds down; .5 or above rounds up.
- Example: an FX result of 4,732.49 displays as 4,732; 4,732.50 displays as 4,733. Do not round to tens or hundreds.
- The final amount must be quoted and confirmed before payment. Never silently change the price after the user accepts the quote.

## 2. Currency-specific precision
"Whole unit, no decimals" is a product display/charge rule, not permission to mishandle currencies or provider settlement.
- Store ISO 4217 currency code and exponent with every amount.
- For currencies with a conventional minor unit, a whole major-unit charge is represented in integer minor units (for example, 350.00 in a two-decimal currency is stored as 35000 minor units).
- For zero-decimal currencies, store whole units as the currency's smallest unit.
- For currencies where a whole-unit amount is not supported by the local payment rail, do not invent a workaround. Confirm the provider's valid charge precision and local regulatory requirements before enabling that market.
- UI membership prices must render with zero fractional digits and appropriate locale grouping/symbol placement.
- Do not assume all countries use the same currency, number formatting, or payment methods.

## 3. Referral commissions: percentage-based globally
The Kenya reference membership price establishes the global commission ratios:
- Level 1 (direct inviter): KES 200 / KES 350 = 4/7 = 57.142857142857...% of the paid membership amount.
- Level 2 (inviter's inviter): KES 100 / KES 350 = 2/7 = 28.571428571428...% of the paid membership amount.
- Combined referral allocation: 6/7 = 85.714285714285...% of the eligible net membership amount.
- The remaining 1/7 is not automatically distributable commission; it is retained for platform economics and must cover applicable costs, taxes, refunds, payment fees and other obligations as modelled.
- Calculate commissions from the actual successfully captured local-currency membership amount, not by separately converting fixed KES 200 and KES 100 amounts.
- Calculate in integer minor units using exact rational arithmetic (4/7 and 2/7); never binary floating-point.
- Apply a documented deterministic rounding/allocation method so the two commissions never exceed the eligible commission pool or create unfunded ledger value. Define treatment of indivisible remainder in the ledger specification before implementation.
- Commission eligibility is subject to confirmed referral attribution, successful payment settlement, fraud checks, refunds/chargebacks policy, and applicable law. No commission is earned merely because someone clicks a referral link or registers.
- Referral commissions are liabilities recorded in an immutable, auditable ledger. Do not silently rewrite historical commissions when FX rates or a user's country changes.
- If membership discounts, refunds, taxes or fees change the commissionable base, define that base explicitly before launch; never assume gross checkout value is always commissionable.

## 4. Earnings and balances are not membership prices
The no-decimal display rule for membership checkout must not be applied indiscriminately to task rewards, worker balances, referral ledgers, provider settlement, refunds, fees or payout records.
- Preserve each monetary value in its correct currency precision and smallest-unit representation.
- Display precision must follow the currency and payout-provider rules for that specific amount.
- Never discard fractional value from a ledger just to make the UI look simpler.

## 5. Country and account currency
- Suggest a country using browser/device locale or permitted location inference; ask the user to confirm or change it.
- Country, currency code (ISO 4217), currency exponent, language/locale and payment rail are separate attributes.
- A user changing country must not silently rewrite historical transactions or ledger entries.
- Where a country has multiple currencies or payment methods, make supported choices explicit.

## 6. FX and quote integrity
- Use a reputable FX provider and retain provider, rate, source currency, target currency, timestamp and quote identifier.
- Define a rate freshness window and quote expiry. Show the final whole-unit price and expiry before checkout.
- Refresh and reconfirm if a quote expires before payment.
- Generate and validate checkout amounts server-side; never trust a client-submitted amount or currency.
- If FX is unavailable or stale, do not invent a price. Explain that localized pricing is temporarily unavailable and offer a safe retry.
- Reconcile provider settlement, fees, refunds and chargebacks separately from the customer-facing whole-unit quote.

## 7. Required tests
- Nearest-integer boundaries: 4,732.49 -> 4,732; 4,732.50 -> 4,733; 4,732.99 -> 4,733.
- Test zero-, two- and three-exponent currencies and each enabled payment provider's precision.
- Test exact 4/7 and 2/7 commission arithmetic, indivisible remainders, and proof that commission allocations do not exceed the eligible pool.
- Test FX expiry, unavailable rates, provider failure, refunds, chargebacks and country changes.
- Prove historical ledger entries remain immutable and membership display rounding does not alter worker earnings or payout records.
