import Link from "next/link";
import { Brand } from "@/components/auth/Brand";
import { isLocale, type Locale } from "@/lib/i18n/messages";

const copy = {
  en: {
    eyebrow: "FURSIVO · PRIVACY", title: "Privacy Policy",
    notice: "Development draft — this is not the final privacy notice. Public registration must remain disabled until the policy is completed and reviewed for each supported market.",
    intro: "FURSIVO is being designed to connect people with digital task opportunities. We intend to collect only the information needed to create and secure an account, provide the service, support task participation, prevent fraud and communicate important service updates.",
    collect: "Information considered for collection",
    items: ["Account identifiers such as username and email address.", "Country, preferred language and phone number.", "Authentication and security records managed by our identity provider.", "Consent records showing the policy versions presented during registration.", "Service, support and operational records needed to provide and protect FURSIVO."],
    use: "How information may be used",
    useText: "Account setup, authentication, account security, support, service delivery, fraud prevention, payment and withdrawal administration where those features are available, and legally required recordkeeping.",
    before: "Matters that must be completed before launch",
    beforeText: "The final policy must identify the responsible legal entity, applicable legal bases, precise retention periods, processors and service providers, international transfers, user rights, complaint routes, contact details and country-specific requirements. These items are intentionally not invented in this draft.",
    status: "Current status: Policy text is incomplete and requires professional legal review and human linguistic review in English, Swahili and French.",
    back: "Return to FURSIVO",
  },
  sw: {
    eyebrow: "FURSIVO · FARAGHA", title: "Sera ya Faragha",
    notice: "Rasimu ya maendeleo — hii si taarifa ya mwisho ya faragha. Usajili wa umma lazima ubaki umezimwa hadi sera ikamilishwe na kupitiwa kwa kila soko linaloungwa mkono.",
    intro: "FURSIVO inatengenezwa ili kuwaunganisha watu na fursa za kazi za kidijitali. Tunakusudia kukusanya taarifa zinazohitajika tu kuunda na kulinda akaunti, kutoa huduma, kusaidia ushiriki wa kazi, kuzuia udanganyifu na kutuma taarifa muhimu za huduma.",
    collect: "Taarifa zinazoweza kukusanywa",
    items: ["Taarifa za akaunti kama jina la mtumiaji na barua pepe.", "Nchi, lugha unayopendelea na nambari ya simu.", "Rekodi za uthibitishaji na usalama zinazosimamiwa na mtoa huduma wetu wa utambulisho.", "Rekodi za ridhaa zinazoonyesha matoleo ya sera yaliyowasilishwa wakati wa usajili.", "Rekodi za huduma, msaada na uendeshaji zinazohitajika kutoa na kulinda FURSIVO."],
    use: "Jinsi taarifa zinavyoweza kutumika",
    useText: "Kuanzisha akaunti, uthibitishaji, usalama wa akaunti, msaada, utoaji wa huduma, kuzuia udanganyifu, usimamizi wa malipo na utoaji wa fedha pale vipengele hivyo vinapopatikana, pamoja na utunzaji wa rekodi unaotakiwa kisheria.",
    before: "Mambo ya kukamilisha kabla ya uzinduzi",
    beforeText: "Sera ya mwisho lazima itaje taasisi ya kisheria inayohusika, misingi ya kisheria ya matumizi ya taarifa, muda mahususi wa kuhifadhi taarifa, wachakataji na watoa huduma, uhamishaji wa taarifa kimataifa, haki za watumiaji, njia za malalamiko, mawasiliano na masharti ya kila nchi. Hatutungi taarifa hizi katika rasimu hii.",
    status: "Hali ya sasa: Sera haijakamilika na inahitaji mapitio ya kisheria pamoja na mapitio ya lugha ya kibinadamu kwa Kiingereza, Kiswahili na Kifaransa.",
    back: "Rudi FURSIVO",
  },
  fr: {
    eyebrow: "FURSIVO · CONFIDENTIALITÉ", title: "Politique de confidentialité",
    notice: "Projet en développement — ce document n’est pas l’avis de confidentialité définitif. Les inscriptions publiques doivent rester désactivées jusqu’à ce que la politique soit finalisée et examinée pour chaque marché pris en charge.",
    intro: "FURSIVO est conçu pour mettre les personnes en relation avec des opportunités de tâches numériques. Nous prévoyons de collecter uniquement les informations nécessaires à la création et à la protection du compte, à la fourniture du service, à la participation aux tâches, à la prévention de la fraude et aux communications importantes.",
    collect: "Informations susceptibles d’être collectées",
    items: ["Identifiants du compte, comme le nom d’utilisateur et l’adresse e-mail.", "Pays, langue préférée et numéro de téléphone.", "Données d’authentification et de sécurité gérées par notre fournisseur d’identité.", "Enregistrements du consentement indiquant les versions des documents présentées lors de l’inscription.", "Données de service, d’assistance et d’exploitation nécessaires au fonctionnement et à la protection de FURSIVO."],
    use: "Utilisation possible des informations",
    useText: "Création du compte, authentification, sécurité, assistance, fourniture du service, prévention de la fraude, gestion des paiements et retraits lorsque ces fonctionnalités seront disponibles, ainsi que conservation des registres exigés par la loi.",
    before: "Points à finaliser avant le lancement",
    beforeText: "La politique définitive devra identifier l’entité juridique responsable, les bases juridiques applicables, les durées précises de conservation, les sous-traitants et prestataires, les transferts internationaux, les droits des utilisateurs, les voies de réclamation, les coordonnées et les exigences propres à chaque pays. Ces éléments ne sont pas inventés dans ce projet.",
    status: "Statut actuel : le texte est incomplet et doit faire l’objet d’une validation juridique et d’une relecture linguistique humaine en anglais, swahili et français.",
    back: "Retour à FURSIVO",
  },
} as const;

export default async function PrivacyDraftPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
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
        <h2>{t.collect}</h2>
        <ul>{t.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>{t.use}</h2>
        <p>{t.useText}</p>
        <h2>{t.before}</h2>
        <p>{t.beforeText}</p>
        <p><strong>{t.status}</strong></p>
        <p><Link href={"/welcome?lang=" + locale}>{t.back}</Link></p>
      </div>
    </main>
  );
}
