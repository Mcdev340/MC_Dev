import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getPricingItems, getPricingNotes, type Price, type PricingItem } from "@/data/pricing";
import { getFaqItems, pricingFaqIds } from "@/data/faq";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SavingBadge } from "@/components/ui/SavingBadge";
import { HeroFacts, PageHero, type HeroFact } from "@/components/ui/PageHero";
import { getT } from "@/lib/i18n-server";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { tr, type Lang, type Translator } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/tarifs",
    title: t("Tarifs site web, application et IA au Sénégal", "Pricing – Websites, apps and AI in Senegal"),
    description: t(
      "Site vitrine dès 250 000 FCFA, assistant WhatsApp IA, applications web et mobiles. Devis gratuit sous 48 h, paiement en 2 fois par Wave ou Orange Money.",
      "Business websites from 250,000 FCFA, AI WhatsApp assistant, web and mobile apps. Free quote within 48 h, pay in 2 installments via Wave or Orange Money.",
    ),
  });
}

/** Comment afficher les offres d'un groupe. */
type GroupVariant = "offers" | "quotes" | "wide";

type PricingGroupConfig = {
  id: string;
  title: string;
  intro: string;
  icon: IconName;
  variant: GroupVariant;
  itemIds: string[];
};

/** Les offres rangées par besoin (les prix restent dans data/pricing.ts). */
function getPricingGroups(t: Translator): PricingGroupConfig[] {
  return [
    {
      id: "visibilite",
      title: t("Être visible en ligne", "Get seen online"),
      intro: t(
        "Un site professionnel pour être trouvé sur Google et contacté facilement.",
        "A professional website to be found on Google and contacted easily.",
      ),
      icon: "monitor",
      variant: "offers",
      itemIds: ["site-essentiel", "pack-presence", "site-business"],
    },
    {
      id: "ia",
      title: t("Gagner du temps avec l'IA", "Save time with AI"),
      intro: t(
        "Un assistant qui répond à vos clients, et des tâches qui se font toutes seules.",
        "An assistant that answers your customers, and tasks that get done on their own.",
      ),
      icon: "bot",
      variant: "offers",
      itemIds: ["assistant-whatsapp", "automatisation"],
    },
    {
      id: "sur-mesure",
      title: t("Projets sur mesure", "Custom projects"),
      intro: t(
        "Boutique, outil de gestion ou application : le prix dépend de vos besoins.",
        "Online store, management tool or app: the price depends on your needs.",
      ),
      icon: "code",
      variant: "quotes",
      itemIds: ["ecommerce", "application-web", "application-mobile"],
    },
    {
      id: "suivi",
      title: t("Après la livraison", "After delivery"),
      intro: t(
        "30 jours de corrections sont offerts après la mise en ligne. Ensuite, c'est vous qui choisissez.",
        "30 days of fixes are free after launch. After that, it's your choice.",
      ),
      icon: "wrench",
      variant: "wide",
      itemIds: ["suivi-mensuel"],
    },
  ];
}

function getGroups(lang: Lang) {
  const pricingItems = getPricingItems(lang);
  return getPricingGroups(tr(lang)).map((group) => ({
    ...group,
    items: group.itemIds
      .map((id) => pricingItems.find((item) => item.id === id))
      .filter((item): item is PricingItem => Boolean(item)),
  }));
}

type PricingGroupData = ReturnType<typeof getGroups>[number];

/** Ce dont les cartes ont besoin : langue, traduction, lien de devis. */
type CardContext = { t: Translator; quoteLink: (item: PricingItem) => string };

function PriceTag({ price, t, inverted = false }: { price: Price; t: Translator; inverted?: boolean }) {
  const muted = inverted ? "text-blue-100" : "text-slate-500";
  return (
    <p className="mt-4">
      {price.from && <span className={`block text-sm ${muted}`}>{t("À partir de", "From")}</span>}
      <span className={`whitespace-nowrap font-display text-3xl font-extrabold ${inverted ? "text-gold" : "text-accent"}`}>
        {price.amount}
      </span>
      {price.period && <span className={`ml-1.5 text-base font-semibold ${muted}`}>{price.period}</span>}
    </p>
  );
}

function FeatureList({ features, inverted = false }: { features: string[]; inverted?: boolean }) {
  return (
    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature} className={`flex gap-3 leading-snug ${inverted ? "text-blue-50" : "text-slate-700"}`}>
          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${inverted ? "bg-gold text-[#0f172a]" : "bg-success/10 text-success"}`}>
            <Icon name="check" className="h-3.5 w-3.5" />
          </span>
          {feature}
        </li>
      ))}
    </ul>
  );
}

/** Offre à prix de départ ; l'offre conseillée ressort en bleu nuit. */
function OfferCard({ item, ctx }: { item: PricingItem; ctx: CardContext }) {
  const { t, quoteLink } = ctx;
  const featured = Boolean(item.highlight);
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl p-6 sm:p-8 ${
        featured ? "hero-gradient text-white shadow-lift ring-2 ring-gold lg:-translate-y-3" : "card card-hover"
      }`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wide text-[#0f172a] shadow-soft">
          {t("Le plus complet", "Most complete")}
        </span>
      )}
      <h3 className={`font-display text-xl font-bold ${featured ? "text-white" : "text-slate-900"}`}>{item.title}</h3>
      <PriceTag price={item.price} t={t} inverted={featured} />
      {item.saving && <SavingBadge saving={item.saving} inverted={featured} className="mt-3" />}
      <p className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-sm ${featured ? "bg-white/10 text-blue-50" : "bg-accent/5 text-accent"}`}>
        <Icon name="clock" className="h-4 w-4" />
        {item.delay}
      </p>
      <div className={`mt-6 flex-1 border-t pt-6 ${featured ? "border-white/15" : "border-slate-100"}`}>
        <FeatureList features={item.features} inverted={featured} />
      </div>
      <a href={quoteLink(item)} target="_blank" rel="noopener noreferrer" className={`mt-8 w-full ${featured ? "btn-primary" : "btn-ghost"}`}>
        {t("Demander un devis", "Request a quote")}
      </a>
    </article>
  );
}

/** Projet dont le prix dépend des besoins : carte plus compacte. */
function QuoteCard({ item, ctx }: { item: PricingItem; ctx: CardContext }) {
  const { t, quoteLink } = ctx;
  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
        <span className="shrink-0 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">{item.price.amount}</span>
      </div>
      <div className="mt-5 flex-1 text-sm">
        <FeatureList features={item.features} />
      </div>
      <p className="mt-5 flex items-center gap-1.5 text-sm text-slate-500">
        <Icon name="clock" className="h-4 w-4" />
        {t(`Délai : ${item.delay.toLowerCase()}`, `Timeline: ${item.delay.toLowerCase()}`)}
      </p>
      <a href={quoteLink(item)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5 w-full">
        {t("Décrire mon projet", "Describe my project")}
      </a>
    </article>
  );
}

/** Abonnement : carte en largeur, prix à droite. */
function WideCard({ item, ctx }: { item: PricingItem; ctx: CardContext }) {
  const { t, quoteLink } = ctx;
  return (
    <article className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
      <div>
        <h3 className="font-display text-2xl font-bold text-slate-900">{item.title}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.features.map((feature) => (
            <li key={feature} className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300">
              <Icon name="check" className="h-3.5 w-3.5" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="md:text-right">
        <PriceTag price={item.price} t={t} />
        <p className="mt-1 text-sm text-slate-500">{item.delay}</p>
        <a href={quoteLink(item)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full md:w-auto">
          {t("Demander un devis", "Request a quote")}
        </a>
      </div>
    </article>
  );
}

const GRID_BY_VARIANT: Record<GroupVariant, (count: number) => string> = {
  offers: (count) => (count >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2"),
  quotes: () => "sm:grid-cols-2 lg:grid-cols-3",
  wide: () => "",
};

function renderCard(variant: GroupVariant, item: PricingItem, ctx: CardContext) {
  if (variant === "quotes") return <QuoteCard item={item} ctx={ctx} />;
  if (variant === "wide") return <WideCard item={item} ctx={ctx} />;
  return <OfferCard item={item} ctx={ctx} />;
}

function PricingGroup({ group, ctx }: { group: PricingGroupData; ctx: CardContext }) {
  return (
    <div id={group.id} className="scroll-mt-28 space-y-8">
      <Reveal className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-soft dark:bg-blue-600">
          <Icon name={group.icon} className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">{group.title}</h2>
          <p className="mt-1 text-slate-500">{group.intro}</p>
        </div>
      </Reveal>
      <div className={`grid gap-6 lg:gap-8 ${GRID_BY_VARIANT[group.variant](group.items.length)}`}>
        {group.items.map((item, i) => (
          <Reveal key={item.id} delay={i * 80} className="h-full">
            {renderCard(group.variant, item, ctx)}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function GoodToKnow({ lang, t }: { lang: Lang; t: Translator }) {
  const pricingNotes = getPricingNotes(lang);
  return (
    <section className="section border-y border-slate-200 bg-surface" aria-labelledby="bon-a-savoir">
      <div className="container-page">
        <div className="mx-auto max-w-6xl space-y-8">
          <Reveal className="text-center">
            <h2 id="bon-a-savoir" className="section-title">
              {t("Bon à savoir", "Good to know")}
            </h2>
            <p className="section-lead mx-auto mt-3">
              {t("Les règles sont les mêmes pour tous les projets.", "The same rules apply to every project.")}
            </p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pricingNotes.map((note, i) => (
              <li key={note.text}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="h-full rounded-2xl border border-slate-200 bg-background p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
                      <Icon name={note.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-4 leading-relaxed text-slate-700">{note.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PricingFaq({ lang, t }: { lang: Lang; t: Translator }) {
  const pricingFaq = getFaqItems(lang).filter((item) => pricingFaqIds.includes(item.id));
  return (
    <section className="section" aria-labelledby="tarifs-faq">
      <div className="container-page">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
          <Reveal className="space-y-4">
            <h2 id="tarifs-faq" className="section-title">
              {t("Les questions qu'on me pose le plus", "The questions I get asked most")}
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {t(
                "Propriété du site, paiement, frais après la livraison : les réponses avant de vous lancer.",
                "Website ownership, payment, costs after delivery: the answers before you get started.",
              )}
            </p>
            <Link href="/faq" className="inline-flex items-center gap-1 font-semibold text-accent transition-all hover:gap-2">
              {t("Toutes les questions", "All questions")}
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </Reveal>
          <FaqAccordion items={pricingFaq} />
        </div>
      </div>
    </section>
  );
}

export default async function TarifsPage() {
  const { lang, t } = await getT();
  const CTA = getCta(lang);
  const messages = getWhatsappMessages(lang);
  const groups = getGroups(lang);
  const ctx: CardContext = { t, quoteLink: (item) => whatsappLink(messages.offer(item.title)) };

  const startingPrice = getPricingItems(lang).find((item) => item.id === "site-essentiel")?.price.amount;
  const heroFacts: HeroFact[] = [
    ...(startingPrice
      ? [{ value: startingPrice, label: t("pour démarrer avec un site vitrine", "to start with a business website") }]
      : []),
    { value: "48 h", label: t("pour recevoir votre devis gratuit", "to receive your free quote") },
    { value: "50 / 50", label: t("payé au démarrage, puis à la livraison", "paid at the start, then on delivery") },
  ];

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("Tarifs", "Pricing"), path: "/tarifs" }]} />
      <PageHero
        icon="wallet"
        eyebrow={t("Tarifs", "Pricing")}
        title={t(
          <>
            Des prix clairs, <span className="text-gold">sans surprise.</span>
          </>,
          <>
            Clear prices, <span className="text-gold">no surprises.</span>
          </>,
        )}
        lead={t(
          "Chaque projet est unique : ces tarifs sont des points de départ, et votre devis détaillé est gratuit.",
          "Every project is unique: these prices are starting points, and your detailed quote is free.",
        )}
      >
        <HeroFacts items={heroFacts} />
      </PageHero>

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-6xl space-y-20">
            {groups.map((group) => (
              <PricingGroup key={group.id} group={group} ctx={ctx} />
            ))}
          </div>
        </div>
      </section>

      <GoodToKnow lang={lang} t={t} />

      <PricingFaq lang={lang} t={t} />

      <CtaBanner
        title={t("Recevez votre devis détaillé, gratuitement", "Get your detailed quote, for free")}
        text={t(
          "Dites-moi ce dont vous avez besoin : je vous envoie un devis clair sous 48 h, sans engagement.",
          "Tell me what you need: I'll send you a clear quote within 48 h, with no commitment.",
        )}
      >
        <Link href="/contact#formulaire" className="btn-primary">
          {CTA.quote}
        </Link>
        <a
          href={whatsappLink(messages.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light"
        >
          {CTA.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
