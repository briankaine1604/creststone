import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { listings, stats } from "../data/content";
import PriceTag from "../components/PriceTag";

export default function Home() {
  const featured = listings.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2400&q=80&auto=format&fit=crop"
          alt="Modern waterfront villa at dusk, Banana Island, Lagos"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/40" />

        <div className="relative h-full mx-auto max-w-[1400px] px-6 md:px-10 flex flex-col justify-end pb-24">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-light mb-5">
              Est. 2015 &mdash; Lagos Private Advisory
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.05] max-w-3xl text-ivory">
              Exceptional Properties for Extraordinary Living
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-ivory/70 max-w-lg text-base md:text-lg leading-relaxed">
              Discreet acquisition and advisory for Lagos's most coveted
              addresses &mdash; curated for the discerning few.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="bg-ivory text-charcoal text-xs uppercase tracking-[0.18em] px-7 py-4 hover:bg-gold-light transition-colors"
              >
                Explore Portfolio
              </Link>
              <Link
                to="/contact"
                className="border border-ivory/50 text-ivory text-xs uppercase tracking-[0.18em] px-7 py-4 hover:border-ivory transition-colors"
              >
                Schedule Consultation
              </Link>
              <Link
                to="/matchmaker"
                className="border border-ivory/50 text-ivory text-xs uppercase tracking-[0.18em] px-7 py-4 hover:border-ivory transition-colors"
              >
                Find My Match
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ivory text-charcoal">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-20">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`text-center md:text-left ${i > 0 ? "md:border-l md:border-charcoal/15 md:pl-8" : ""}`}
                >
                  <p className="font-serif text-4xl md:text-5xl text-gold-deep">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-charcoal/50">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured listings */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pb-8">
        <Reveal>
          <div className="flex items-end justify-between mb-5 mt-10">
            <h2 className="font-serif italic text-3xl md:text-4xl text-ivory">
              Selected Portfolio
            </h2>
            <p className="hidden sm:block text-xs uppercase tracking-[0.15em] text-ivory/40">
              Curated Residences
            </p>
          </div>
          <div className="hairline mb-16" />
        </Reveal>

        <div className="space-y-20 md:space-y-28">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <div
                className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Link to="/portfolio" className="block overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-[380px] md:h-[460px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </Link>
                <div>
                  <p className="font-serif italic text-gold-light text-lg mb-3">
                    {item.id}.
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-ivory leading-tight">
                    {item.name}
                  </h3>
                  <p className="mt-4 text-ivory/60 leading-relaxed max-w-md">
                    {item.tagline}
                  </p>
                  <div className="hairline my-6 max-w-md" />
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <PriceTag priceUsd={item.priceUsd} tone="dark" />
                    <span className="text-ivory/50">
                      {item.beds} Bed &nbsp;/&nbsp; {item.baths} Bath
                      &nbsp;/&nbsp; {item.sqm} SQM
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Standard */}
      <section className="bg-ivory text-charcoal">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-28 md:py-32 text-center">
          <Reveal>
            <svg
              width="180"
              height="56"
              viewBox="0 0 180 56"
              fill="none"
              className="mx-auto mb-8"
              aria-label="Line illustration of the Lagos coastline, from the mainland to Eko Atlantic"
            >
              <path
                d="M2 38 C 20 34, 34 40, 48 36 C 62 32, 70 40, 86 37"
                stroke="#8A6D42"
                strokeWidth="1"
                opacity="0.55"
              />
              <path
                d="M86 37 C 102 33, 110 42, 126 39 C 138 37, 142 30, 156 29"
                stroke="#8A6D42"
                strokeWidth="1"
              />
              <path
                d="M156 29 C 164 27.5, 172 30, 176 26"
                stroke="#8A6D42"
                strokeWidth="1.5"
              />
              <circle cx="168" cy="24" r="2.5" fill="#8A6D42" />
            </svg>
            <h2 className="font-serif italic text-3xl md:text-4xl text-charcoal max-w-2xl mx-auto">
              The CrestStone Standard
            </h2>
            <p className="mt-6 text-charcoal/60 max-w-xl mx-auto leading-relaxed">
              Our advisory transcends traditional brokerage. We curate
              life-changing assets for the discerning few, combining deep local
              Lagosian expertise with global standards of privacy and precision.
            </p>
            <div className="w-24 h-px bg-gold-deep/50 mx-auto mt-10" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
