import Link from "next/link";
import { Brand } from "@/components/auth/Brand";
import { isLocale, type Locale } from "@/lib/i18n/messages";

const copy = {
  en: {
    eyebrow: "FURSIVO · TERMS", title: "Terms of Service",
    notice: "Development draft — these are not the final terms. Public registration must remain disabled until the terms are completed and reviewed for each supported market.",
    intro: "These draft headings describe topics that FURSIVO's final Terms of Service must address. They are not a binding or complete contract.",
    eligibility: "Accounts and eligibility",
    eligibilityText: "The final terms must explain age and eligibility requirements, account accuracy, account security, verification and permitted account use.",
    tasks: "Tasks and submissions",
    tasksText: "The final terms must describe task eligibility, instructions, deadlines, quality review, rejection reasons, disputes and the fact that task availability may vary by country and over time.",
    money: "Membership, earnings and withdrawals",
    moneyText: "The final terms must define one-time membership, localized prices, refunds, any task rewards, approval requirements, withdrawal thresholds, payout methods, payment timing and all applicable limitations. Membership must not be described as a guarantee of income or work volume.",
    referrals: "Referrals and acceptable use",
    referralsText: "The final terms must define valid referral attribution and qualification, anti-fraud controls, prohibited behavior, account suspension, support and appeals.",
    review: "Legal review required",
    reviewText: "The operating entity, governing law, consumer protection, tax obligations, dispute process, contact information and market-specific rules must be supplied and reviewed before release.",
    status: "Current status: This is an outline for product design only, not the final contract.",
    back: "Return to FURSIVO",
  },
  sw: {
    eyebrow: "FURSIVO · MASHARTI", title: "Masharti ya Matumizi",
    notice: "Rasimu ya maendeleo — haya si masharti ya mwisho. Usajili wa umma lazima ubaki umezimwa hadi masharti yakamilishwe na kupitiwa kwa kila soko linaloungwa mkono.",
    intro: "Vichwa hivi vya rasimu vinaonyesha mada ambazo Masharti ya mwisho ya FURSIVO yanapaswa kushughulikia. Huu si mkataba kamili wala wa kisheria.",
    eligibility: "Akaunti na ustahiki",
    eligibilityText: "Masharti ya mwisho lazima yaeleze umri na vigezo vya ustahiki, usahihi wa taarifa za akaunti, usalama wa akaunti, uthibitishaji na matumizi yanayoruhusiwa.",
    tasks: "Kazi na kazi zilizowasilishwa",
    tasksText: "Masharti ya mwisho lazima yaeleze ustahiki wa kazi, maelekezo, muda wa mwisho, ukaguzi wa ubora, sababu za kukataa kazi, malalamiko na ukweli kwamba upatikanaji wa kazi unaweza kutofautiana kati ya nchi na kwa muda.",
    money: "Uanachama, mapato na utoaji wa fedha",
    moneyText: "Masharti ya mwisho lazima yafafanue uanachama wa malipo ya mara moja, bei za kila nchi, marejesho ya fedha, malipo ya kazi, masharti ya kuidhinisha, viwango vya chini vya kutoa fedha, njia za malipo, muda wa malipo na mipaka husika. Uanachama haupaswi kuwasilishwa kama dhamana ya mapato au kiasi cha kazi.",
    referrals: "Rufaa na matumizi yanayokubalika",
    referralsText: "Masharti ya mwisho lazima yafafanue uhusishaji na ustahiki wa rufaa, udhibiti wa kuzuia udanganyifu, tabia zilizopigwa marufuku, kusimamishwa kwa akaunti, msaada na rufaa za maamuzi.",
    review: "Mapitio ya kisheria yanahitajika",
    reviewText: "Taasisi inayoendesha huduma, sheria inayotumika, ulinzi wa watumiaji, wajibu wa kodi, utaratibu wa kutatua migogoro, mawasiliano na masharti ya kila soko lazima yatolewe na kupitiwa kabla ya uzinduzi.",
    status: "Hali ya sasa: Huu ni muhtasari wa kubuni bidhaa tu, si mkataba wa mwisho.",
    back: "Rudi FURSIVO",
  },
  fr: {
    eyebrow: "FURSIVO · CONDITIONS", title: "Conditions d’utilisation",
    notice: "Projet en développement — ces conditions ne sont pas définitives. Les inscriptions publiques doivent rester désactivées jusqu’à leur finalisation et leur examen pour chaque marché pris en charge.",
    intro: "Ces rubriques présentent les sujets que les Conditions d’utilisation définitives de FURSIVO devront couvrir. Ce document n’est ni complet ni contractuel.",
    eligibility: "Comptes et admissibilité",
    eligibilityText: "Les conditions définitives devront préciser l’âge et les critères d’admissibilité, l’exactitude des informations du compte, la sécurité, la vérification et les usages autorisés.",
    tasks: "Tâches et soumissions",
    tasksText: "Les conditions définitives devront décrire l’admissibilité aux tâches, les instructions, les délais, le contrôle qualité, les motifs de rejet, les litiges et le fait que la disponibilité des tâches peut varier selon le pays et au fil du temps.",
    money: "Adhésion, gains et retraits",
    moneyText: "Les conditions définitives devront définir l’adhésion payée une seule fois, les prix locaux, les remboursements, les éventuelles récompenses de tâches, les règles d’approbation, les seuils de retrait, les moyens et délais de paiement ainsi que les limites applicables. L’adhésion ne doit pas être présentée comme une garantie de revenus ou de volume de travail.",
    referrals: "Parrainage et utilisation acceptable",
    referralsText: "Les conditions définitives devront définir l’attribution et l’éligibilité des parrainages, les contrôles antifraude, les comportements interdits, la suspension des comptes, l’assistance et les recours.",
    review: "Validation juridique requise",
    reviewText: "L’entité exploitante, le droit applicable, la protection des consommateurs, les obligations fiscales, la procédure de règlement des litiges, les coordonnées et les règles propres à chaque marché devront être fournis et examinés avant le lancement.",
    status: "Statut actuel : il s’agit uniquement d’un plan de contenu pour la conception du produit, pas du contrat définitif.",
    back: "Retour à FURSIVO",
  },
} as const;

export default async function TermsDraftPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const params = await searchParams;
  const locale: Locale = isLocale(params.lang) ? params.lang : "en";
  const t = copy[locale];

  return (
    <main className="legal-page" lang={locale}>
      <div className="legal-wrap">
        <Brand />
        <p className="eyebrow" style={{ marginTop: 42 }}>{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <div className="legal-status">{t.notice}</div>
        <p>{t.intro}</p>
        <h2>{t.eligibility}</h2>
        <p>{t.eligibilityText}</p>
        <h2>{t.tasks}</h2>
        <p>{t.tasksText}</p>
        <h2>{t.money}</h2>
        <p>{t.moneyText}</p>
        <h2>{t.referrals}</h2>
        <p>{t.referralsText}</p>
        <h2>{t.review}</h2>
        <p>{t.reviewText}</p>
        <p><strong>{t.status}</strong></p>
        <p><Link href={"/welcome?lang=" + locale}>{t.back}</Link></p>
      </div>
    </main>
  );
}
