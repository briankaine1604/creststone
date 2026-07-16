import { useState } from "react";
import Reveal from "../components/Reveal";
import { callAI } from "../lib/api";

export default function DossierTool() {
  const [specs, setSpecs] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleGenerate() {
    if (!specs.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await callAI("summarize-dossier", { specs });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-ivory text-charcoal pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-gold-deep mb-4">
            Internal Tool &mdash; Advisory Use
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal">
            Dossier Assistant
          </h1>
          <p className="mt-5 text-charcoal/60 max-w-xl leading-relaxed">
            Paste raw property specs and notes as given by an agent. This
            drafts listing copy in the CrestStone house voice for an advisor
            to review before publishing.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12">
            <label className="block text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-3">
              Raw Specs &amp; Notes
            </label>
            <textarea
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              rows={6}
              placeholder="e.g. 5 bed 6 bath house in old ikoyi, 900sqm, has a pool, generator, bq for staff, close to the water, owner wants 1.1m usd, recently renovated kitchen..."
              className="w-full bg-transparent border border-charcoal/25 p-4 text-sm text-charcoal placeholder:text-charcoal/30 outline-none focus:border-gold-deep resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !specs.trim()}
              className="mt-4 bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] px-7 py-4 hover:bg-gold-deep transition-colors disabled:opacity-40"
            >
              {loading ? "Drafting..." : "Generate Listing Copy"}
            </button>
            {error && <p className="mt-3 text-xs text-red-600/80">{error}</p>}
          </div>
        </Reveal>

        {result && (
          <Reveal>
            <div className="mt-14 border border-gold-deep/25 p-8">
              <p className="text-[11px] uppercase tracking-[0.15em] text-gold-deep mb-4">
                Draft &mdash; Review Before Publishing
              </p>
              <p className="font-serif italic text-2xl text-charcoal leading-snug">
                {result.tagline}
              </p>
              <div className="w-16 h-px bg-gold-deep/40 my-5" />
              <p className="text-charcoal/70 leading-relaxed">
                {result.description}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
