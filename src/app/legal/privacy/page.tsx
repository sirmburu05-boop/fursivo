import Link from "next/link";
import { Brand } from "@/components/auth/Brand";

export default function PrivacyDraftPage() {
  return (
    <main className="legal-page">
      <div className="legal-wrap">
        <Brand />
        <p className="eyebrow" style={{ marginTop: 42 }}>FURSIVO · PRIVACY</p>
        <h1>Privacy Policy</h1>
        <div className="legal-status">Development draft — this is not the final privacy notice. Public registration must remain disabled until the policy is completed and reviewed for each supported market.</div>
        <p>FURSIVO is being designed to connect people with digital task opportunities. We intend to collect only the information needed to create and secure an account, provide the service, support task participation, prevent fraud and communicate important service updates.</p>
        <h2>Information considered for collection</h2>
        <ul>
          <li>Account identifiers such as username and email address.</li>
          <li>Country, preferred language and phone number.</li>
          <li>Authentication and security records managed by our identity provider.</li>
          <li>Consent records showing the policy versions presented during registration.</li>
          <li>Service, support and operational records needed to provide and protect FURSIVO.</li>
        </ul>
        <h2>How information may be used</h2>
        <p>Account setup, authentication, account security, support, service delivery, fraud prevention, payment and withdrawal administration where those features are available, and legally required recordkeeping.</p>
        <h2>Matters that must be completed before launch</h2>
        <p>The final policy must identify the responsible legal entity, applicable legal bases, precise retention periods, processors and service providers, international transfers, user rights, complaint routes, contact details and country-specific requirements. These items are intentionally not invented in this draft.</p>
        <p><strong>Current status:</strong> Policy text is incomplete and requires professional legal review and human linguistic review in English, Swahili and French.</p>
        <p><Link href="/welcome">Return to FURSIVO</Link></p>
      </div>
    </main>
  );
}
