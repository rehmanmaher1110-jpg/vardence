import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/data/posts";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Plant Journal — Care Guides & Seasonal Tips | Verdance Nursery" },
      {
        name: "description",
        content:
          "Grower-written buying guides, indoor and outdoor plant care advice, and season-by-season gardening tips from our Kent nursery.",
      },
      { property: "og:title", content: "Plant Journal | Verdance Nursery" },
      {
        property: "og:description",
        content: "Buying guides, care advice and seasonal gardening tips from our growers.",
      },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Journal", item: "/blog" },
          ]),
        ),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 lg:px-10">
      <Breadcrumbs items={[{ label: "Journal", to: "/blog" }]} />

      <header className="mt-8 max-w-2xl">
        <p className="eyebrow">The Growing Notes</p>
        <h1 className="mt-3 text-5xl">Plant journal</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Buying guides, indoor and outdoor plant care, and seasonal advice written by the people
          who grow what we sell.
        </p>
      </header>

      <ul className="mt-12 divide-y divide-border border-y border-border">
        {posts.map((post) => (
          <li key={post.slug} className="py-8">
            <p className="eyebrow">
              {post.category} · {post.readMinutes} min read
            </p>
            <h2 className="mt-3 text-3xl leading-snug">
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="transition-colors hover:text-moss"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{post.excerpt}</p>
            <p className="mt-4">
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="text-xs uppercase tracking-[0.16em] text-moss hover:underline"
              >
                Read the guide
              </Link>
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-muted-foreground">
        Looking for a plant instead?{" "}
        <Link to="/catalog" className="text-moss underline">
          Browse the catalog
        </Link>{" "}
        or read the{" "}
        <Link to="/care" className="text-moss underline">
          full care guide
        </Link>
        .
      </p>
    </div>
  );
}
