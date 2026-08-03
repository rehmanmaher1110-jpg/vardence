import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPlant, type Plant } from "@/data/plants";
import { getPlantContent, relatedPlants } from "@/data/plant-content";
import { Stars } from "@/components/site/Stars";
import { PlantCard } from "@/components/site/PlantCard";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/plants/$slug")({
  loader: ({ params }) => {
    const plant = getPlant(params.slug);
    if (!plant) throw notFound();
    return { plant };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Plant not found" }, { name: "robots", content: "noindex" }] };
    }
    const { plant } = loaderData as { plant: Plant };
    const content = getPlantContent(plant);
    const url = `/plants/${params.slug}`;
    const title = `${plant.name} (${plant.scientificName}) — Buy Online | Verdance Nursery`;
    const description = `${plant.description} ${plant.sunlight} light, water ${plant.water.toLowerCase()}. Grown in Kent and delivered rooted.`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${plant.name} | Verdance Nursery` },
        { property: "og:description", content: plant.description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: plant.name,
            alternateName: plant.scientificName,
            description: plant.description,
            category: plant.category,
            brand: { "@type": "Brand", name: "Verdance Nursery" },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: plant.rating,
              reviewCount: plant.reviewCount,
            },
            review: content.reviews.map((r) => ({
              "@type": "Review",
              author: { "@type": "Person", name: r.author },
              datePublished: r.date,
              reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
              reviewBody: r.body,
            })),
            offers: {
              "@type": "Offer",
              price: plant.price,
              priceCurrency: "GBP",
              availability: plant.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", item: "/" },
              { name: "Catalog", item: "/catalog" },
              { name: plant.category, item: `/catalog?category=${encodeURIComponent(plant.category)}` },
              { name: plant.name, item: url },
            ]),
          ),
        },
      ],
    };
  },
  component: PlantDetail,
});

function PlantDetail() {
  const { plant } = Route.useLoaderData() as { plant: Plant };
  const { benefits, faqs, reviews } = getPlantContent(plant);
  const discount = plant.compareAtPrice
    ? Math.round((1 - plant.price / plant.compareAtPrice) * 100)
    : 0;

  const specs = [
    ["Water", plant.water],
    ["Sunlight", plant.sunlight],
    ["Temperature", plant.temperature],
    ["Humidity", plant.humidity],
    ["Growth speed", plant.growthSpeed],
    ["Pot size", plant.potSize],
    ["Mature height", plant.height],
    ["Fertilizer", plant.fertilizer],
  ] as const;

  const related = relatedPlants(plant);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
      <Breadcrumbs
        items={[
          { label: "Catalog", to: "/catalog" },
          { label: plant.category, to: "/catalog", search: { category: plant.category } },
          { label: plant.name },
        ]}
      />

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="space-y-3">
          <img
            src={plant.image}
            alt={`${plant.name} (${plant.scientificName}) growing in a ${plant.potSize} at Verdance Nursery`}
            width={900}
            height={1100}
            fetchPriority="high"
            decoding="async"
            className="aspect-4/5 w-full bg-muted object-cover"
          />
          <ul className="grid grid-cols-3 gap-3">
            {[
              `${plant.name} leaf detail`,
              `${plant.name} root ball and nursery pot`,
              `${plant.name} shown at full mature height of ${plant.height}`,
            ].map((caption, i) => (
              <li key={caption}>
                <img
                  src={plant.image}
                  alt={caption}
                  width={900}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full bg-muted object-cover opacity-80 transition-opacity hover:opacity-100"
                  key={i}
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">
            {plant.category} · {plant.placement}
          </p>
          <h1 className="mt-3 text-5xl leading-tight">{plant.name}</h1>
          <p className="mt-2 font-display text-lg italic text-muted-foreground">
            {plant.scientificName}
          </p>

          <div className="mt-5">
            <Stars rating={plant.rating} count={plant.reviewCount} />
          </div>

          <p className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl">£{plant.price}</span>
            {plant.compareAtPrice && (
              <>
                <span className="text-muted-foreground line-through">£{plant.compareAtPrice}</span>
                <span className="bg-gold px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-forest">
                  Save {discount}%
                </span>
              </>
            )}
          </p>

          <p className="mt-3 text-sm text-muted-foreground">
            {plant.inStock ? `In stock — ${plant.stockCount} ready to ship` : "Currently sold out"}
          </p>

          <p className="mt-6 text-base leading-relaxed">{plant.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="btn-forest min-h-11" disabled={!plant.inStock}>
              {plant.inStock ? "Add to cart" : "Notify me"}
            </button>
            <button type="button" className="btn-outline-forest min-h-11 text-moss">
              Save to wishlist
            </button>
          </div>

          <section className="mt-10 border-t border-border pt-8">
            <h2 className="text-2xl">Benefits</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {benefits.map((b) => (
                <li key={b} className="border-l border-moss/40 pl-4">
                  {b}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 border-t border-border pt-8">
            <h2 className="text-2xl">Care instructions</h2>
            <p className="mt-2 text-sm text-muted-foreground">{plant.care}</p>
            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {specs.map(([term, value]) => (
                <div key={term} className="border-b border-border/70 pb-3">
                  <dt className="eyebrow">{term}</dt>
                  <dd className="mt-1 text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">
              More detail in our{" "}
              <Link to="/care" className="text-moss underline">
                complete plant care guide
              </Link>{" "}
              and the{" "}
              <Link to="/blog" className="text-moss underline">
                growing journal
              </Link>
              .
            </p>
          </section>
        </div>
      </div>

      <section className="mt-20 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl">Frequently asked questions</h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.question} className="border-b border-border pb-6">
                <dt className="text-xl">{f.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-4xl">Customer reviews</h2>
          <ul className="mt-8 space-y-8">
            {reviews.map((r) => (
              <li key={r.author} className="border-l border-moss/40 pl-6">
                <Stars rating={r.rating} />
                <blockquote className="mt-3 leading-relaxed">{r.body}</blockquote>
                <p className="eyebrow mt-3">
                  {r.author} · {r.location} ·{" "}
                  <time dateTime={r.date}>
                    {new Date(r.date).toLocaleDateString("en-GB", {
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-4xl">Related plants</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PlantCard key={p.slug} plant={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
