import PriceTag from "./PriceTag";
import { findNearestComparable, explainComparable } from "../lib/comparables";
import { listings } from "../data/content";

export default function NearestComparable({ target }) {
  const match = findNearestComparable(target, listings);
  if (!match) return null;

  const { listing } = match;

  return (
    <div className="mt-6 border border-gold-deep/25 p-5 flex gap-4 items-center">
      <img
        src={listing.image}
        alt={listing.name}
        className="w-20 h-20 object-cover flex-shrink-0"
      />
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.15em] text-gold-deep mb-1">
          Nearest Comparable
        </p>
        <p className="font-serif text-lg text-charcoal leading-tight truncate">
          {listing.name}
        </p>
        <p className="text-xs text-charcoal/50 mt-1">
          {explainComparable(target, match)}
        </p>
        <div className="mt-2">
          <PriceTag priceUsd={listing.priceUsd} tone="light" />
        </div>
      </div>
    </div>
  );
}
