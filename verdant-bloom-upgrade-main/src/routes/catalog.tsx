import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { plants, categories, type Plant } from "@/data/plants";
import { PlantCard } from "@/components/site/PlantCard";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

type Search = { category?: string };

export const Route = createFileRoute("/catalog")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Plant Catalog — Indoor & Outdoor Plants | Verdance Nursery" },
      {
        name: "description",
        content:
          "Browse glasshouse-grown plants by category, price, rating and light needs. Full care details on every listing.",
      },
      { property: "og:title", content: "Plant Catalog | Verdance Nursery" },
      {
        property: "og:description",
        content: "Filter indoor and outdoor plants by category, price, rating and availability.",
      },
      { property: "og:url", content: "/catalog" },
    ],
    links: [{ rel: "canonical", href: "/catalog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Catalog", item: "/catalog" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Verdance Nursery plant catalog",
          numberOfItems: plants.length,
          itemListElement: plants.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `/plants/${p.slug}`,
          })),
        }),
      },
    ],
  }),
  component: Catalog,
});

type Sort = "popular" | "newest" | "az" | "price-asc" | "price-desc";

function Catalog() {
  const { category: initialCategory } = Route.useSearch();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory ?? "All");
  const [placement, setPlacement] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("popular");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = plants.filter(
      (p) =>
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.scientificName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)) &&
        (category === "All" || p.category === category) &&
        (placement === "All" || p.placement === placement) &&
        p.price <= maxPrice &&
        p.rating >= minRating &&
        (!inStockOnly || p.inStock),
    );
    const sorters: Record<Sort, (a: Plant, b: Plant) => number> = {
      popular: (a, b) => b.popularity - a.popularity,
      newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
      az: (a, b) => a.name.localeCompare(b.name),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
    };
    return [...filtered].sort(sorters[sort]);
  }, [query, category, placement, maxPrice, minRating, inStockOnly, sort]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
      <Breadcrumbs items={[{ label: "Catalog" }]} />

      <header className="mt-8 max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-3 text-5xl">Plant catalog</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {plants.length} varieties grown on site. Every listing carries watering, light,
          humidity and feeding detail.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside aria-label="Filters" className="space-y-7 lg:sticky lg:top-24 lg:self-start">
          <Field label="Search">
            <input
              type="search"
              value={query}
              maxLength={80}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Monstera, fern…"
              className="min-h-11 w-full rounded-sm border border-input bg-background px-3 text-sm"
            />
          </Field>

          <Field label="Category">
            <Select value={category} onChange={setCategory} options={["All", ...categories]} />
          </Field>

          <Field label="Placement">
            <Select value={placement} onChange={setPlacement} options={["All", "Indoor", "Outdoor"]} />
          </Field>

          <Field label={`Max price — $${maxPrice}`}>
            <input
              type="range"
              min={20}
              max={200}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-moss"
            />
          </Field>

          <Field label="Minimum rating">
            <Select
              value={String(minRating)}
              onChange={(v) => setMinRating(Number(v))}
              options={["0", "4", "4.5"]}
              labels={{ "0": "Any", "4": "4.0+", "4.5": "4.5+" }}
            />
          </Field>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="size-4 accent-moss"
            />
            In stock only
          </label>

          <Field label="Sort by">
            <Select
              value={sort}
              onChange={(v) => setSort(v as Sort)}
              options={["popular", "newest", "az", "price-asc", "price-desc"]}
              labels={{
                popular: "Most popular",
                newest: "Latest arrivals",
                az: "Alphabetical A–Z",
                "price-asc": "Price: low to high",
                "price-desc": "Price: high to low",
              }}
            />
          </Field>
        </aside>

        <section aria-label="Results">
          <p className="eyebrow mb-6" role="status">
            {results.length} {results.length === 1 ? "plant" : "plants"}
          </p>
          {results.length === 0 ? (
            <p className="border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              No plants match those filters. Try widening the price or rating range.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <PlantCard key={p.slug} plant={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
  labels,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  labels?: Record<string, string>;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-h-11 w-full rounded-sm border border-input bg-background px-3 text-sm"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {labels?.[o] ?? o}
        </option>
      ))}
    </select>
  );
}
