import Link from "next/link";

export default function CheckEmailPage() {
  return (
    <main className="legal-page">
      <div className="legal-wrap">
        <p className="eyebrow">FURSIVO · ACCOUNT</p>
        <h1>Check your email</h1>
        <p>We have sent a confirmation link if this address can be registered. Open it to verify your email address, then return here to sign in.</p>
        <p><Link href="/login">Return to log in</Link></p>
      </div>
    </main>
  );
}
