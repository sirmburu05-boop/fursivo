import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import { Brand } from "@/components/auth/Brand";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/welcome");
  }

  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims?.sub) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("username, country_code, preferred_language")
    .eq("id", claims.sub)
    .maybeSingle();

  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <Brand />
        <form action={signOut}>
          <button type="submit" className="secondary-button">Sign out</button>
        </form>
      </header>
      <section className="dashboard-content">
        <p className="eyebrow">FURSIVO MEMBER AREA</p>
        <h1>Welcome{profile?.username ? ", " + profile.username : " to your workspace"}.</h1>
        <p className="auth-intro">{profile?.preferred_language === "sw" ? "Akaunti yako ya FURSIVO imeunganishwa." : profile?.preferred_language === "fr" ? "Votre compte FURSIVO est connecté." : "Your FURSIVO account is connected."}</p>
        <div className="dashboard-panel">
          <h2>Account setup</h2>
          <p className="api-status">Authenticated session verified</p>
          <p style={{ color: "#708075", fontSize: 13, lineHeight: 1.8 }}>
            This is the first protected workspace shell. Task inventory, wallet balances, referrals and membership will be added only after their data models and operating rules are approved.
          </p>
          {profile?.country_code && <p style={{ color: "#52665A", fontSize: 12 }}>Country: {profile.country_code}</p>}
          <p style={{ color: "#89958B", fontSize: 10 }}>No earnings or task activity is being simulated on this screen.</p>
        </div>
      </section>
    </main>
  );
}
