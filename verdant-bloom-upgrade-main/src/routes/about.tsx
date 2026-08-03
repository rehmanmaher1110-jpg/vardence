import { createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/hero-nursery.jpg";
import { Link } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Verdance Nursery — Growing in Kent Since 1998" },
      {
        name: "description",
        content:
          "Verdance is a family-run Kent nursery propagating indoor and outdoor plants on site and shipping them rooted across the UK.",
      },
      { property: "og:title", content: "About Verdance Nursery" },
      {
        property: "og:description",
        content: "A family-run Kent nursery growing every plant it sells since 1998.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "About", item: "/about" },
          ]),
        ),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 lg:px-10">
      <Breadcrumbs items={[{ label: "About" }]} />
      <p className="eyebrow mt-8">Est. 1998 · Kent</p>
      <h1 className="mt-3 max-w-2xl text-5xl leading-tight">
        A nursery, not a warehouse with a website.
      </h1>

      <img
        src={heroImage}
        alt="The Verdance glasshouse interior with mature tropical plants"
        width={1600}
        height={1104}
        loading="lazy"
        className="mt-12 aspect-16/9 w-full bg-muted object-cover"
      />

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <p className="leading-relaxed text-muted-foreground">
          Verdance began as two glasshouses behind a family home outside Canterbury. Nearly three
          decades later we still propagate everything we sell — no drop-shipping, no imported
          pallets rebadged the morning they arrive.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Plants are hardened under real light for a full season before they're listed, which is
          why they settle quickly once they reach you. Each order ships rooted in its own soil,
          with a care sheet written by the grower who raised it.
        </p>
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        See what we are growing in the{" "}
        <Link to="/catalog" className="text-moss underline">
          plant catalog
        </Link>
        , read the{" "}
        <Link to="/care" className="text-moss underline">
          care guide
        </Link>
        , or{" "}
        <Link to="/contact" className="text-moss underline">
          get in touch
        </Link>
        .
      </p>
    </div>
  );
}
