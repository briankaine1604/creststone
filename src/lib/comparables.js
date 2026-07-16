import { haversineKm, formatDistance } from "./geo";

/**
 * Scores every available listing against the target on three signals —
 * distance, price similarity, bedroom-count match — and returns the
 * single best alternative. Pure arithmetic, no AI call.
 */
export function findNearestComparable(target, listings) {
  const candidates = listings.filter(
    (l) => l.id !== target.id && l.available !== false,
  );
  if (!candidates.length) return null;

  const scored = candidates.map((l) => {
    const distanceKm = haversineKm(target.location, l.location);
    const priceDiffPct =
      Math.abs(l.priceUsd - target.priceUsd) / target.priceUsd;
    const bedDiff = Math.abs(l.beds - target.beds);

    // Lower is better. Distance in km, price gap and bed gap weighted
    // so a nearby-but-wildly-different-price home doesn't win purely
    // on proximity.
    const score = distanceKm * 1 + priceDiffPct * 50 + bedDiff * 5;

    return { listing: l, distanceKm, priceDiffPct, bedDiff, score };
  });

  scored.sort((a, b) => a.score - b.score);
  return scored[0];
}

export function explainComparable(target, match) {
  const { listing, distanceKm, priceDiffPct, bedDiff } = match;
  const reasons = [formatDistance(distanceKm)];

  if (priceDiffPct < 0.15) reasons.push("a closely matched price tier");
  reasons.push(
    bedDiff === 0
      ? `the same ${listing.beds}-bedroom configuration`
      : `a comparable ${listing.beds}-bedroom layout`,
  );
  if (listing.neighborhood === target.neighborhood) {
    reasons.push(`also within ${listing.neighborhood}`);
  }

  return `Suggested for ${reasons.join(", ")}.`;
}
