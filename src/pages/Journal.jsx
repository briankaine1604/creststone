import { useState } from "react";
import Reveal from "../components/Reveal";
import { articles, featuredArticle } from "../data/content";

export default function Journal() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <div>
      {/* Featured */}
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <img
          src={featuredArticle.image}
          alt={featuredArticle.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/10" />
        <div className="relative h-full mx-auto max-w-[1400px] px-6 md:px-10 flex flex-col justify-end pb-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light mb-4">
              {featuredArticle.category}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-ivory max-w-3xl leading-[1.1]">
              {featuredArticle.title}
            </h1>
            <div className="w-16 h-px bg-gold-light/70 mt-8" />
          </Reveal>
        </div>
      </section>

      <div className="bg-ivory text-charcoal">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <Reveal>
            <div className="max-w-md mb-16">
              <h2 className="font-serif text-3xl text-charcoal">Market Insights</h2>
              <p className="mt-3 text-charcoal/50 text-sm leading-relaxed">
                A quarterly examination of the strategic shifts defining West
                Africa's most prestigious real estate ecosystems.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-x-14 gap-y-14">
            {articles.map((a, i) => (
              <Reveal key={a.title} delay={(i % 2) * 100}>
                <article className="group cursor-pointer">
                  <div className="overflow-hidden mb-5">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-64 object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.15em] text-gold-deep mb-2">
                    {a.category}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-gold-deep transition-colors">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/50 leading-relaxed">
                    {a.dek}
                  </p>
                  <div className="w-full h-px bg-gold-deep/25 mt-6" />
                </article>
              </Reveal>
            ))}
          </div>

          {/* Subscribe */}
          <Reveal>
            <div className="mt-28 bg-charcoal text-ivory px-8 py-16 md:py-20 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-light mb-5">
                The Archive
              </p>
              <h3 className="font-serif italic text-3xl md:text-4xl text-ivory max-w-xl mx-auto">
                Access the full quarterly anthology.
              </h3>
              <form
                onSubmit={handleSubmit}
                className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 bg-transparent border border-ivory/30 px-5 py-3.5 text-sm text-ivory placeholder:text-ivory/30 outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="border border-gold/60 text-ivory text-xs uppercase tracking-[0.18em] px-7 py-3.5 hover:bg-gold hover:text-charcoal hover:border-gold transition-colors"
                >
                  Subscribe
                </button>
              </form>
              {submitted && (
                <p className="mt-4 text-xs text-gold-light">
                  Welcome to the anthology &mdash; check your inbox to confirm.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
