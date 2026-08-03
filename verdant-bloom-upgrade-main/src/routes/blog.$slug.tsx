import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost, posts, type BlogPost } from "@/data/posts";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    const url = `/blog/${params.slug}`;
    return {
      meta: [
        { title: `${post.title} | Verdance Nursery` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { "@type": "Organization", name: "Verdance Nursery" },
            publisher: { "@type": "Organization", name: "Verdance Nursery" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", item: "/" },
              { name: "Journal", item: "/blog" },
              { name: post.title, item: url },
            ]),
          ),
        },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const more = posts.filter((p) => p.slug !== post.slug);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 lg:px-10">
      <Breadcrumbs items={[{ label: "Journal", to: "/blog" }, { label: post.title }]} />

      <header className="mt-8">
        <p className="eyebrow">
          {post.category} ·{" "}
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>{" "}
          · {post.readMinutes} min read
        </p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
      </header>

      <div className="mt-12 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-3xl">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <aside className="mt-16 border-t border-border pt-8">
        <h2 className="text-2xl">Keep reading</h2>
        <ul className="mt-4 space-y-3">
          {more.map((p) => (
            <li key={p.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="text-sm text-moss hover:underline"
              >
                {p.title}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/catalog" className="text-sm text-moss hover:underline">
              Shop the plant catalog
            </Link>
          </li>
          <li>
            <Link to="/care" className="text-sm text-moss hover:underline">
              Read the complete plant care guide
            </Link>
          </li>
        </ul>
      </aside>
    </article>
  );
}
