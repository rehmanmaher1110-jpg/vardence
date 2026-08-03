import { Link } from "@tanstack/react-router";
import type { Plant } from "@/data/plants";
import { Stars } from "./Stars";

/** Product card used across the homepage and catalog. */
export function PlantCard({ plant }: { plant: Plant }) {
  const discount = plant.compareAtPrice
    ? Math.round((1 - plant.price / plant.compareAtPrice) * 100)
    : 0;

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-sm">
      <Link
        to="/plants/$slug"
        params={{ slug: plant.slug }}
        className="relative block overflow-hidden bg-muted"
      >
        <img
          src={plant.image}
          alt={`${plant.name} (${plant.scientificName}) in a pot`}
          width={900}
          height={1100}
          loading="lazy"
          className="aspect-4/5 w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <span className="bg-forest/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cream">
            {plant.placement}
          </span>
          {discount > 0 && (
            <span className="bg-gold px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-forest">
              −{discount}%
            </span>
          )}
          {!plant.inStock && (
            <span className="bg-background/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Sold out
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="eyebrow">{plant.category}</p>
        <h3 className="text-2xl leading-tight">
          <Link to="/plants/$slug" params={{ slug: plant.slug }} className="hover:text-moss">
            {plant.name}
          </Link>
        </h3>
        <p className="font-display text-sm italic text-muted-foreground">
          {plant.scientificName}
        </p>
        <Stars rating={plant.rating} count={plant.reviewCount} />
        <p className="line-clamp-2 text-sm text-muted-foreground">{plant.description}</p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-2xl">${plant.price}</span>
            {plant.compareAtPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${plant.compareAtPrice}
              </span>
            )}
          </p>
          <Link
            to="/plants/$slug"
            params={{ slug: plant.slug }}
            className="btn-outline-forest text-moss"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
