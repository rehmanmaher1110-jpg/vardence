import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/care")({
  head: () => ({
    meta: [
      { title: "Plant Care Guide — Watering, Light & Feeding | Verdance Nursery" },
      {
        name: "description",
        content:
          "Grower-written guidance on watering, light, humidity, feeding and repotting for indoor and outdoor plants.",
      },
      { property: "og:title", content: "Plant Care Guide | Verdance Nursery" },
      {
        property: "og:description",
        content: "How our growers water, light, feed and repot every plant we sell.",
      },
      { property: "og:url", content: "/care" },
    ],
    links: [{ rel: "canonical", href: "/care" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Plant care guide", item: "/care" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
    ],
  }),
  component: CarePage,
});

const sections = [
  {
    title: "Watering",
    body: "Water thoroughly until it runs from the drainage holes, then let the top third of the soil dry before the next round. Lifting the pot tells you more than any schedule: a light pot is a thirsty pot. In winter, halve the frequency for everything except actively flowering plants.",
  },
  {
    title: "Light",
    body: "Bright indirect means a spot where you can read comfortably all day without a lamp, usually within two metres of a window. Pale, stretched new growth means too little light. Bleached patches or crisp margins mean too much unfiltered sun.",
  },
  {
    title: "Humidity",
    body: "Tropical foliage such as calathea and monstera prefers 60% or more. Group plants together, stand pots on a wet pebble tray, or run a small humidifier. Misting looks helpful but raises humidity for minutes, not hours.",
  },
  {
    title: "Feeding",
    body: "Fertilise only during active growth, March to September. A balanced liquid feed at half strength every four weeks suits most houseplants. Feeding a dormant plant burns roots that aren't taking nutrients up.",
  },
  {
    title: "Repotting",
    body: "Move up one pot size — about 3cm wider — when roots circle the base or water runs straight through. Early spring is ideal. Never bury the stem deeper than it sat before.",
  },
  {
    title: "Troubleshooting",
    body: "Yellow lower leaves usually mean overwatering. Brown crisp tips point to dry air or mineral build-up in tap water. Sudden leaf drop is almost always a change in position, draught or temperature.",
  },
];

const faqs = [
  {
    question: "How often should I water a houseplant?",
    answer:
      "There is no universal schedule. Water thoroughly when the top third of the compost is dry, then let it drain fully. Lifting the pot is the most reliable test: a light pot is thirsty, a heavy one is not.",
  },
  {
    question: "What does bright indirect light actually mean?",
    answer:
      "A position where you could read comfortably all day without a lamp, usually within two metres of a window but out of direct beams of sun.",
  },
  {
    question: "Why are my plant's leaf tips going brown and crisp?",
    answer:
      "Usually dry air or mineral build-up from tap water. Raise humidity by grouping plants or using a pebble tray, and switch sensitive species such as calathea to filtered or rainwater.",
  },
  {
    question: "Should I feed plants in winter?",
    answer:
      "No. Fertilise only during active growth, roughly March to September. Feeding a dormant plant burns roots that are not taking nutrients up.",
  },
  {
    question: "When is the right time to repot?",
    answer:
      "Early spring, once roots circle the base of the pot or water runs straight through. Move up one pot size, about 3cm wider, and never bury the stem deeper than it sat before.",
  },
];

function CarePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 lg:px-10">
      <Breadcrumbs items={[{ label: "Plant care guide" }]} />
      <p className="eyebrow mt-8">From our growers</p>
      <h1 className="mt-3 text-5xl">Plant care guide</h1>
      <p className="mt-5 text-base text-muted-foreground">
        The same guidance we follow in the glasshouse, condensed to what actually changes
        outcomes at home.
      </p>

      <div className="mt-14 space-y-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-3xl">{s.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="text-3xl">Plant care FAQs</h2>
        <dl className="mt-8 space-y-6">
          {faqs.map((f) => (
            <div key={f.question} className="border-b border-border pb-6">
              <dt className="text-xl">{f.question}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        Ready to choose one?{" "}
        <Link to="/catalog" className="text-moss underline">
          Browse the catalog
        </Link>
        , read our{" "}
        <Link to="/blog" className="text-moss underline">
          buying and seasonal guides
        </Link>
        , or{" "}
        <Link to="/contact" className="text-moss underline">
          ask a grower
        </Link>
        .
      </p>
    </div>
  );
}
