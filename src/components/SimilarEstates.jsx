import { useState } from "react";
import PriceTag from "./PriceTag";
import { callAI } from "../lib/api";
import { listings } from "../data/content";

export default function SimilarEstates({ target }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState(null);

  async function handleClick() {
    if (matches) {
      setOpen((o) => !o);
      return;
    }
    setOpen(true);
    setLoading(true);
    setError(null);
    try {
      const lean = listings
        .filter((l) => l.id !== target.id && l.available !== false)
        .map(({ id, name, neighborhood, priceUsd, beds, baths, sqm }) => ({
          id,
          name,
          neighborhood,
          priceUsd,
          beds,
          baths,
          sqm,
        }));
      const targetLean = {
        id: target.id,
        name: target.name,
        neighborhood: target.neighborhood,
        priceUsd: target.priceUsd,
        beds: target.beds,
        baths: target.baths,
        sqm: target.sqm,
      };
      const data = await callAI("similar", {
        target: targetLean,
        listings: lean,
      });
      setMatches(
        (data.matches || [])
          .map((m) => {
            const item = listings.find((l) => l.id === m.id);
            return item ? { ...item, reasoning: m.reasoning } : null;
          })
          .filter(Boolean),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6">
      <button
        onClick={handleClick}
        className="text-xs uppercase tracking-[0.15em] text-gold-deep hover:text-charcoal transition-colors"
      >
        {open ? "Hide Similar Estates" : "Show Similar Estates"}
      </button>

      {open && (
        <div className="mt-4 space-y-4 max-w-md">
          {loading && (
            <p className="text-sm text-charcoal/40">
              Finding comparable estates...
            </p>
          )}
          {error && <p className="text-xs text-red-600/80">{error}</p>}
          {matches?.length === 0 && (
            <p className="text-sm text-charcoal/40">
              No close comparables found right now.
            </p>
          )}
          {matches?.map((m) => (
            <div
              key={m.id}
              className="flex gap-3 border border-gold-deep/20 p-3"
            >
              <img
                src={m.image}
                alt={m.name}
                className="w-16 h-16 object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="font-serif text-sm text-charcoal truncate">
                  {m.name}
                </p>
                <p className="text-xs text-charcoal/40 mt-0.5">{m.reasoning}</p>
                <div className="mt-1">
                  <PriceTag priceUsd={m.priceUsd} tone="light" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
