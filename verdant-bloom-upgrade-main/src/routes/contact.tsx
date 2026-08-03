import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Verdance Nursery — Plant Advice & Order Help" },
      {
        name: "description",
        content:
          "Talk to the growers at Verdance Nursery in Kent about plant care, delivery or an existing order. We reply within one working day.",
      },
      { property: "og:title", content: "Contact Verdance Nursery" },
      {
        property: "og:description",
        content: "Reach our Kent growers for plant care advice, delivery and order questions.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Contact", item: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 lg:px-10">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <header className="mt-8 max-w-2xl">
        <p className="eyebrow">We reply within one working day</p>
        <h1 className="mt-3 text-5xl">Contact the nursery</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Questions about a plant, a delivery or a leaf that has started to sulk — send a photo and
          the grower who raised it will answer.
        </p>
      </header>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_280px]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="contact-name" className="eyebrow block">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              className="mt-2 min-h-11 w-full rounded-sm border border-input bg-background px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="eyebrow block">
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={255}
              autoComplete="email"
              className="mt-2 min-h-11 w-full rounded-sm border border-input bg-background px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="eyebrow block">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              maxLength={2000}
              className="mt-2 w-full rounded-sm border border-input bg-background p-3 text-sm"
            />
          </div>
          <button type="submit" className="btn-forest">
            Send message
          </button>
        </form>

        <aside className="space-y-6 text-sm">
          <div>
            <h2 className="eyebrow">Nursery</h2>
            <address className="mt-2 not-italic text-muted-foreground">
              Verdance Nursery
              <br />
              Chartham Lane
              <br />
              Canterbury, Kent
              <br />
              United Kingdom
            </address>
          </div>
          <div>
            <h2 className="eyebrow">Email</h2>
            <p className="mt-2">
              <a href="mailto:hello@verdance.example" className="text-moss hover:underline">
                hello@verdance.example
              </a>
            </p>
          </div>
          <div>
            <h2 className="eyebrow">Opening hours</h2>
            <p className="mt-2 text-muted-foreground">Mon–Sat, 9am–5pm</p>
          </div>
          <div>
            <h2 className="eyebrow">Before you write</h2>
            <ul className="mt-2 space-y-1">
              <li>
                <Link to="/care" className="text-moss hover:underline">
                  Plant care guide
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-moss hover:underline">
                  Journal & buying guides
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="text-moss hover:underline">
                  Plant catalog
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
