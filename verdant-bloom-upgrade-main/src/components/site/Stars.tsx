import { Star } from "lucide-react";

interface StarsProps {
  rating: number;
  count?: number;
  className?: string;
}

/** Accessible star rating display. */
export function Stars({ rating, count, className = "" }: StarsProps) {
  return (
    <div
      className={`flex items-center gap-1.5 ${className}`}
      aria-label={`Rated ${rating} out of 5${count ? ` from ${count} reviews` : ""}`}
    >
      <span className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`size-3.5 ${
              i <= Math.round(rating) ? "fill-gold text-gold" : "text-border"
            }`}
          />
        ))}
      </span>
      <span className="text-xs text-muted-foreground">
        {rating.toFixed(1)}
        {count ? ` (${count})` : ""}
      </span>
    </div>
  );
}
