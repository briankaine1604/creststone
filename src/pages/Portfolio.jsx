import { useState, useMemo } from "react";
import Reveal from "../components/Reveal";
import PriceTag from "../components/PriceTag";
import NearMeButton from "../components/NearMeButton";
import NearestComparable from "../components/NearestComparable";
import { useGeolocation } from "../hooks/useGeolocation";
import { haversineKm, formatDistance } from "../lib/geo";
import { callAI } from "../lib/api";
import { listings } from "../data/content";
import SimilarEstates from "../components/SimilarEstates";
import ListingChat from "../components/ListingChat";

const neighborhoods = [
  "All Locations",
  ...new Set(listings.map((l) => l.neighborhood)),
];

export default function Portfolio() {
  const [neighborhood, setNeighborhood] = useState("All Locations");
  const { status, coords, requestLocation } = useGeolocation();
  const [cleared, setCleared] = useState(false);
  const nearMeActive = status === "granted" && coords !== null && !cleared;
  const [diaspora, setDiaspora] = useState({}); // { [id]: { open, loading, text } }

  // Natural-language search
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [matches, setMatches] = useState(null); // null = no AI search active

  async function toggleDiaspora(item) {
    const current = diaspora[item.id];
    if (current?.text) {
      setDiaspora((d) => ({
        ...d,
        [item.id]: { ...current, open: !current.open },
      }));
      return;
    }
    setDiaspora((d) => ({
      ...d,
      [item.id]: { open: true, loading: true, text: null },
    }));
    try {
      const res = await callAI("diaspora-explain", {
        neighborhood: item.neighborhood,
        tagline: item.tagline,
      });
      setDiaspora((d) => ({
        ...d,
        [item.id]: { open: true, loading: false, text: res.explanation },
      }));
    } catch {
      setDiaspora((d) => ({
        ...d,
        [item.id]: {
          open: true,
          loading: false,
          text: "Couldn't load this right now.",
        },
      }));
    }
  }

  async function handleSearch() {
    if (!query.trim() || searching) return;
    setSearching(true);
    setSearchError(null);
    try {
      const lean = listings.map(
        ({
          id,
          name,
          neighborhood,
          tagline,
          priceUsd,
          beds,
          baths,
          sqm,
          available,
        }) => ({
          id,
          name,
          neighborhood,
          tagline,
          priceUsd,
          beds,
          baths,
          sqm,
          available,
        }),
      );
      const data = await callAI("search", { query, listings: lean });
      setMatches(data.matches || []);
    } catch (err) {
      setSearchError(err.message);
    } finally {
      setSearching(false);
    }
  }

  function clearSearch() {
    setQuery("");
    setMatches(null);
    setSearchError(null);
  }

  const filtered = useMemo(() => {
    let result =
      neighborhood === "All Locations"
        ? listings
        : listings.filter((l) => l.neighborhood === neighborhood);

    if (nearMeActive) {
      result = [...result].sort(
        (a, b) =>
          haversineKm(coords, a.location) - haversineKm(coords, b.location),
      );
    }

    return result;
  }, [neighborhood, nearMeActive, coords]);

  // When an AI search is active, it fully overrides the dropdown/near-me
  // filtering above — simpler mental model than trying to intersect both.
  const displayListings = useMemo(() => {
    if (!matches) return filtered;
    return matches
      .map((m) => {
        const item = listings.find((l) => l.id === m.id);
        return item ? { ...item, reasoning: m.reasoning } : null;
      })
      .filter(Boolean);
  }, [matches, filtered]);

  return (
    <div className="bg-ivory text-charcoal pt-32 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-gold-deep mb-4">
            The Portfolio
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal max-w-2xl">
            Curated Residences Across Lagos
          </h1>
        </Reveal>

        {/* Natural language search */}
        <Reveal delay={60}>
          <div className="mt-10">
            <label className="block text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
              Describe What You're Looking For
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="e.g. waterfront home with a home theater and space for four cars"
                className="flex-1 bg-transparent border-b border-charcoal/25 pb-3 text-charcoal placeholder:text-charcoal/30 outline-none focus:border-gold-deep"
              />
              <button
                onClick={handleSearch}
                disabled={searching || !query.trim()}
                className="text-xs uppercase tracking-[0.15em] border border-charcoal/30 px-6 py-3 hover:border-gold-deep hover:text-gold-deep transition-colors disabled:opacity-40 whitespace-nowrap"
              >
                {searching ? "Searching..." : "Search"}
              </button>
            </div>
            {searchError && (
              <p className="mt-2 text-xs text-red-600/80">{searchError}</p>
            )}
            {matches !== null && (
              <button
                onClick={clearSearch}
                className="mt-3 text-xs uppercase tracking-[0.15em] text-charcoal/50 hover:text-charcoal transition-colors"
              >
                Clear Search &times; Back to Browsing
              </button>
            )}
          </div>
        </Reveal>

        {/* Filter bar — hidden while an AI search is active */}
        {matches === null && (
          <Reveal delay={100}>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                  Neighborhood
                </p>
                <select
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full bg-transparent text-charcoal text-sm border-b border-charcoal/25 pb-2 focus:border-gold-deep outline-none"
                >
                  {neighborhoods.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                  Property Type
                </p>
                <p className="text-sm text-charcoal/70 border-b border-charcoal/25 pb-2">
                  Residences
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                  Budget
                </p>
                <p className="text-sm text-charcoal/70 border-b border-charcoal/25 pb-2">
                  No Limit
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                  Bedrooms
                </p>
                <p className="text-sm text-charcoal/70 border-b border-charcoal/25 pb-2">
                  4+ Bedrooms
                </p>
              </div>
            </div>
            <NearMeButton
              status={status}
              active={nearMeActive}
              onRequest={() => {
                setCleared(false);
                requestLocation();
              }}
              onClear={() => setCleared(true)}
              className="mt-8"
            />
          </Reveal>
        )}

        {/* Listings */}
        <div className="mt-20 space-y-24 md:space-y-32">
          {displayListings.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 80}>
              <div
                className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative overflow-hidden group">
                  <span className="absolute top-4 left-4 z-10 font-serif italic text-ivory/70 text-sm">
                    {item.id}.
                  </span>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-full h-[380px] md:h-[500px] object-cover group-hover:scale-[1.03] transition-transform duration-700 ${
                      item.available === false ? "grayscale opacity-60" : ""
                    }`}
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-gold-deep mb-3">
                    {item.neighborhood}
                    {nearMeActive && !matches && (
                      <span className="text-charcoal/40 normal-case tracking-normal">
                        {" "}
                        &middot;{" "}
                        {formatDistance(haversineKm(coords, item.location))}
                      </span>
                    )}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-tight">
                    {item.name}
                  </h2>
                  <p className="mt-4 text-charcoal/60 leading-relaxed max-w-md">
                    {item.tagline}
                  </p>

                  {item.reasoning && (
                    <p className="mt-3 text-sm text-gold-deep italic max-w-md">
                      Matched &mdash; {item.reasoning}
                    </p>
                  )}

                  <div className="w-full max-w-md h-px bg-gold-deep/30 my-6" />
                  {item.available === false ? (
                    <>
                      <p className="text-sm uppercase tracking-[0.15em] text-charcoal/40 mb-1">
                        No Longer Available
                      </p>
                      <p className="text-sm text-charcoal/40 line-through">
                        <PriceTag priceUsd={item.priceUsd} tone="light" />
                      </p>
                      <NearestComparable target={item} />
                    </>
                  ) : (
                    <>
                      <div className="mb-3">
                        <PriceTag
                          priceUsd={item.priceUsd}
                          tone="light"
                          size="lg"
                        />
                      </div>
                      <p className="text-sm text-charcoal/50 mb-8">
                        {item.beds} Bed &nbsp;/&nbsp; {item.baths} Bath
                        &nbsp;/&nbsp; {item.sqm} SQM
                      </p>
                      <button className="border border-charcoal/30 text-charcoal text-xs uppercase tracking-[0.18em] px-6 py-3.5 hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-colors">
                        View Dossier
                      </button>
                      <SimilarEstates target={item} />
                      <ListingChat listing={item} />
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          ))}

          {displayListings.length === 0 && (
            <p className="text-charcoal/50 text-center py-20">
              {matches !== null
                ? "No residences matched that search. Try describing it differently."
                : "No residences currently match this filter."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
