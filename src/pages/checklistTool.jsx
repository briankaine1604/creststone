import { useState } from "react";
import Reveal from "../components/Reveal";
import { callAI } from "../lib/api";

const PROPERTY_TYPES = [
  "Waterfront Villa",
  "Penthouse / Sky Residence",
  "Gated Estate Home",
  "Commercial / Mixed-Use",
  "Off-Plan Development",
];

export default function ChecklistTool() {
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [budget, setBudget] = useState("");
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleGenerate() {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await callAI("checklist", { propertyType, budget });
      setItems(data.items);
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
            Due-Diligence Checklist
          </h1>
          <p className="mt-5 text-charcoal/60 max-w-xl leading-relaxed">
            Generate a starting checklist for a consultation, based on property
            type and budget tier. Review and adapt before sharing with a client.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-transparent border-b border-charcoal/25 pb-3 text-charcoal outline-none focus:border-gold-deep"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-gold-deep/80 mb-2">
                Budget Tier (optional)
              </label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. $500K - $1M"
                className="w-full bg-transparent border-b border-charcoal/25 pb-3 text-charcoal placeholder:text-charcoal/30 outline-none focus:border-gold-deep"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-8 bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] px-7 py-4 hover:bg-gold-deep transition-colors disabled:opacity-40"
          >
            {loading ? "Drafting..." : "Generate Checklist"}
          </button>
          {error && <p className="mt-3 text-xs text-red-600/80">{error}</p>}
        </Reveal>

        {items && (
          <Reveal>
            <div className="mt-14 border border-gold-deep/25 p-8">
              <p className="text-[11px] uppercase tracking-[0.15em] text-gold-deep mb-5">
                Draft Checklist &mdash; {propertyType}
              </p>
              <ol className="space-y-3">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-4 text-charcoal/75 leading-relaxed"
                  >
                    <span className="font-serif italic text-gold-deep flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
