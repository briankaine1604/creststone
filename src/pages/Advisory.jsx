import { useState } from "react";
import Reveal from "../components/Reveal";
import { advisors } from "../data/content";

export default function Advisory() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <div className="bg-ivory text-charcoal pt-32 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal max-w-2xl leading-tight">
            Meet Our Private Advisory
          </h1>
          <p className="mt-6 text-charcoal/60 max-w-xl leading-relaxed">
            A curated collective of specialists dedicated to the acquisition
            and preservation of Lagos's most distinguished real estate
            assets.
          </p>
          <div className="w-full h-px bg-gold-deep/25 mt-12" />
        </Reveal>

        <div className="mt-20 space-y-24">
          {advisors.map((a, i) => (
            <Reveal key={a.id} delay={i * 100}>
              <div>
                <p className="font-serif italic text-gold-deep text-sm mb-6">
                  Advisor {a.id}
                </p>
                <div
                  className={`grid md:grid-cols-[380px_1fr] gap-8 md:gap-16 items-start ${
                    i % 2 === 1 ? "md:[&>*:first-child]:order-2 md:[&>*:first-child]:justify-self-end" : ""
                  }`}
                >
                  <img
                    src={a.image}
                    alt={a.name}
                    className="w-full max-w-[380px] h-[460px] object-cover grayscale"
                  />
                  <div className={i % 2 === 1 ? "md:text-left" : ""}>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold-deep mb-3">
                      {a.title}
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl text-charcoal">
                      {a.name}
                    </h2>
                    <p className="mt-4 text-xs uppercase tracking-[0.15em] text-charcoal/40">
                      Specialty &mdash; {a.specialty}
                    </p>
                    <p className="mt-5 text-charcoal/60 leading-relaxed max-w-lg">
                      {a.bio}
                    </p>
                    <div className="mt-7 flex gap-6 text-xs uppercase tracking-[0.15em] text-charcoal/60">
                      <span className="hover:text-gold-deep transition-colors cursor-pointer">
                        LinkedIn
                      </span>
                      <span className="hover:text-gold-deep transition-colors cursor-pointer">
                        Email
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full h-px bg-gold-deep/25 mt-20" />
            </Reveal>
          ))}
        </div>

        {/* Newsletter */}
        <Reveal>
          <div className="mt-24 max-w-lg">
            <h3 className="font-serif text-2xl text-charcoal">
              Discretionary Updates
            </h3>
            <p className="mt-3 text-charcoal/50 text-sm leading-relaxed">
              Receive notifications on exclusive off-market opportunities
              and architectural journals.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex gap-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="flex-1 bg-transparent border-b border-charcoal/25 pb-3 text-sm text-charcoal placeholder:text-charcoal/30 outline-none focus:border-gold-deep"
              />
              <button
                type="submit"
                className="text-xs uppercase tracking-[0.18em] text-gold-deep border-b border-gold-deep/50 pb-3 hover:text-charcoal transition-colors"
              >
                Join
              </button>
            </form>
            {submitted && (
              <p className="mt-3 text-xs text-gold-deep">
                Thank you &mdash; you've been added to our discretionary list.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
