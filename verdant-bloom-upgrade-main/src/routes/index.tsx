import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Truck, ShieldCheck, Sprout, Droplets, Sun } from "lucide-react";
import heroImage from "@/assets/hero-nursery.jpg";
import { plants, categories } from "@/data/plants";
import { PlantCard } from "@/components/site/PlantCard";
import { Stars } from "@/components/site/Stars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verdance Nursery — Glasshouse-Grown Plants, Delivered Rooted" },
      {
        name: "description",
        content:
          "Rare and everyday plants grown in our Kent glasshouses. Indoor foliage, trees and aromatics with full care guidance and 30-day plant health guarantee.",
      },
      { property: "og:title", content: "Verdance Nursery — Glasshouse-Grown Plants" },
      {
        property: "og:description",
        content:
          "Indoor foliage, trees and aromatics grown in Kent and delivered rooted with full care guidance.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: heroImage, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Store",
          name: "Verdance Nursery",
          description: "Glasshouse-grown indoor and outdoor plants.",
          address: { "@type": "PostalAddress", addressRegion: "Kent", addressCountry: "GB" },
        }),
      },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "27", label: "Years growing" },
  { value: "68k", label: "Plants rehomed" },
  { value: "4.8", label: "Average rating" },
  { value: "30", label: "Day guarantee" },
];

const reasons = [
  {
    icon: Leaf,
    title: "Grown, not resold",
    body: "Every plant is propagated and hardened in our own glasshouses before it reaches you.",
  },
  {
    icon: Truck,
    title: "Rooted delivery",
    body: "Shipped in moisture-locked crates within 48 hours, pot and soil intact.",
  },
  {
    icon: ShieldCheck,
    title: "30-day guarantee",
    body: "If a plant fails to settle in its first month, we replace it without question.",
  },
];

const careTips = [
  {
    icon: Droplets,
    title: "Water by weight, not calendar",
    body: "Lift the pot. Light means thirsty. Most losses come from a rigid weekly schedule.",
  },
  {
    icon: Sun,
    title: "Read the leaf, not the room",
    body: "Pale new growth means too little light; crisped margins mean too much direct sun.",
  },
  {
    icon: Sprout,
    title: "Feed only while growing",
    body: "Fertilise March to September. Winter feeding burns roots that aren't taking up nutrients.",
  },
];

const reviews = [
  {
    quote:
      "The monstera arrived larger than pictured and hasn't dropped a single leaf. The care card was genuinely useful.",
    name: "Amara O.",
    role: "London",
    rating: 5,
  },
  {
    quote:
      "Third order this year. Packaging is faultless and the plants are visibly healthier than anything from a garden centre.",
    name: "Peter H.",
    role: "Bristol",
    rating: 5,
  },
  {
    quote:
      "My calathea sulked for a fortnight, they replied within hours with a diagnosis. It's thriving now.",
    name: "Ines M.",
    role: "Edinburgh",
    rating: 4,
  },
];

function Home() {
  const featured = plants.slice(0, 3);
  const bestSellers = plants.filter((p) => p.bestSeller);
  const newArrivals = plants.filter((p) => p.newArrival);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImage}
            alt="Interior of the Verdance glasshouse filled with tropical foliage"
            width={1600}
            height={1104}
            fetchPriority="high"
            decoding="async"
            className="hero-drift size-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/70" />
        </div>

        <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-5 py-24 lg:px-10">
          <div className="rise-in max-w-2xl text-cream">
            <p className="eyebrow text-cream/70">Kent glasshouses · Est. 1998</p>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] sm:text-7xl">
              Plants raised slowly, delivered rooted.
            </h1>
            <p className="mt-6 max-w-lg text-base text-cream/80">
              We propagate every specimen ourselves, harden it under real light, and send it to
              you with the care sheet it actually needs.
            </p>
            <div className="mt-10">
              <Link to="/catalog" className="btn-cream">
                Browse the catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-secondary">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-12 md:grid-cols-4 lg:px-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-4xl text-forest">{s.value}</span>
                <span className="eyebrow mt-2 block">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured */}
      <Section eyebrow="Curated this week" title="Featured plants" to="/catalog" cta="See all">
        <Grid>
          {featured.map((p) => (
            <PlantCard key={p.slug} plant={p} />
          ))}
        </Grid>
      </Section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
        <p className="eyebrow">Shop by habit</p>
        <h2 className="mt-3 text-4xl">Categories</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => (
            <li key={c}>
              <Link
                to="/catalog"
                search={{ category: c }}
                className="btn-outline-forest text-moss"
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Best sellers */}
      <Section eyebrow="Most rehomed" title="Best sellers">
        <Grid>
          {bestSellers.map((p) => (
            <PlantCard key={p.slug} plant={p} />
          ))}
        </Grid>
      </Section>

      {/* Offer */}
      <section className="bg-forest text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p className="eyebrow text-cream/60">Summer offer</p>
            <h2 className="mt-3 text-4xl">20% off every aromatic and low-light plant</h2>
            <p className="mt-3 text-sm text-cream/70">
              Applied automatically at checkout until the end of August.
            </p>
          </div>
          <Link to="/catalog" className="btn-outline-forest shrink-0 text-cream">
            Shop the offer
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      <Section eyebrow="Fresh from the benches" title="New arrivals">
        <Grid>
          {newArrivals.map((p) => (
            <PlantCard key={p.slug} plant={p} />
          ))}
        </Grid>
      </Section>

      {/* Why choose us */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
          <p className="eyebrow">Why Verdance</p>
          <h2 className="mt-3 text-4xl">What we do differently</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title}>
                <r.icon className="size-6 text-moss" aria-hidden="true" />
                <h3 className="mt-4 text-2xl">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Care tips */}
      <Section eyebrow="From our growers" title="Plant care tips" to="/care" cta="Full guide">
        <ul className="grid gap-8 md:grid-cols-3">
          {careTips.map((t) => (
            <li key={t.title} className="surface-card rounded-sm p-6">
              <t.icon className="size-6 text-moss" aria-hidden="true" />
              <h3 className="mt-4 text-2xl">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Reviews */}
      <Section eyebrow="Verified buyers" title="Customer reviews">
        <ul className="grid gap-8 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="border-l border-moss/40 pl-6">
              <Stars rating={r.rating} />
              <blockquote className="mt-4 font-display text-xl leading-snug">
                “{r.quote}”
              </blockquote>
              <p className="eyebrow mt-4">
                {r.name} · {r.role}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-10">
        <div className="surface-card rounded-sm p-8 md:p-12">
          <div className="max-w-xl">
            <p className="eyebrow">The Growing Notes</p>
            <h2 className="mt-3 text-4xl">Seasonal care, once a month</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              What to feed, prune and repot — written by the people who grew your plants.
            </p>
          </div>
          <form
            className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              maxLength={255}
              placeholder="you@example.com"
              className="min-h-11 flex-1 rounded-sm border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
            />
            <button type="submit" className="btn-forest">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Gallery */}
      <Section eyebrow="@verdancenursery" title="From the glasshouse">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {plants.slice(0, 4).map((p) => (
            <li key={p.slug} className="overflow-hidden bg-muted">
              <img
                src={p.image}
                alt={`${p.name} photographed in the Verdance glasshouse`}
                width={900}
                height={1100}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function Section({
  eyebrow,
  title,
  to,
  cta,
  children,
}: {
  eyebrow: string;
  title: string;
  to?: string;
  cta?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-4xl">{title}</h2>
        </div>
        {to && cta && (
          <Link to={to} className="text-xs uppercase tracking-[0.16em] text-moss hover:underline">
            {cta}
          </Link>
        )}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
