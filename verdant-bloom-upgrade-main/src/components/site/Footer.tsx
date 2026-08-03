import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 bg-forest text-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between lg:px-10">
        <div className="max-w-sm">
          <p className="font-display text-3xl">Verdance Nursery</p>
          <p className="mt-3 text-sm text-cream/70">
            Glasshouse-grown plants, hand-selected and delivered rooted. Est. 1998, Kent.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/catalog" className="text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream">
            Catalog
          </Link>
          <Link to="/care" className="text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream">
            Plant care
          </Link>
          <Link to="/blog" className="text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream">
            Journal
          </Link>
          <Link to="/about" className="text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream">
            About
          </Link>
          <Link to="/contact" className="text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-cream">
            Contact
          </Link>
        </nav>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-cream/55 lg:px-10">
          © {new Date().getFullYear()} Verdance Nursery. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
