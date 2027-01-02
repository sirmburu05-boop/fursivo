import Link from "next/link";
import { Brand } from "@/components/auth/Brand";

export default function TermsDraftPage() {
  return (
    <main className="legal-page">
      <div className="legal-wrap">
        <Brand />
        <p className="eyebrow" style={{ marginTop: 42 }}>FURSIVO · TERMS</p>
        <h1>Terms of Service</h1>
        <div className="legal-status">Development draft — these are not the final terms. Public registration must remain disabled until the terms are completed and reviewed for each supported market.</div>
        <p>These draft headings describe topics that FURSIVO's final Terms of Service must address. They are not a binding or complete contract.</p>
        <h2>Accounts and eligibility</h2>
        <p>The final terms must explain age and eligibility requirements, account accuracy, account security, verification and permitted account use.</p>
        <h2>Tasks and submissions</h2>
        <p>The final terms must describe task eligibility, instructions, deadlines, quality review, rejection reasons, disputes and the fact that task availability may vary by country and over time.</p>
        <h2>Membership, earnings and withdrawals</h2>
        <p>The final terms must define one-time membership, localized prices, refunds, any task rewards, approval requirements, withdrawal thresholds, payout methods, payment timing and all applicable limitations. Membership must not be described as a guarantee of income or work volume.</p>
        <h2>Referrals and acceptable use</h2>
        <p>The final terms must define valid referral attribution and qualification, anti-fraud controls, prohibited behavior, account suspension, support and appeals.</p>
        <h2>Legal review required</h2>
        <p>The operating entity, governing law, consumer protection, tax obligations, dispute process, contact information and market-specific rules must be supplied and reviewed before release.</p>
        <p><strong>Current status:</strong> This is an outline for product design only, not the final contract.</p>
        <p><Link href="/welcome">Return to FURSIVO</Link></p>
      </div>
    </main>
  );
}
