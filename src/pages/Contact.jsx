import { useState } from "react";
import { callAI } from "../lib/api";
import ParsedNotesCard from "../components/ParsedNotesCard";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  notes: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [parsedNotes, setParsedNotes] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState(null);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleParseNotes() {
    if (!form.notes.trim() || parsing) return;
    setParsing(true);
    setParseError(null);
    try {
      const result = await callAI("parse-notes", { notes: form.notes });
      setParsedNotes(result);
    } catch (err) {
      setParseError(err.message);
    } finally {
      setParsing(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="md:flex md:min-h-screen">
      {/* Image side */}
      <div className="relative h-[45vh] md:h-auto md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80&auto=format&fit=crop"
          alt="Private waterfront estate at dusk, Ikoyi, Lagos"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
        <div className="absolute bottom-8 left-6 right-6 md:left-10 md:right-10">
          <p className="text-xs uppercase tracking-[0.15em] text-gold-light mb-3">
            Ikoyi, Lagos
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-ivory leading-tight max-w-sm">
            Preserving Legacy Through Architectural Prowess
          </h2>
        </div>
      </div>

      {/* Form side */}
      <div className="md:w-1/2 px-6 md:px-16 py-16 md:py-24 flex items-center">
        <div className="max-w-md w-full mx-auto">
          <div className="hairline w-16 mb-6" />
          <p className="text-xs uppercase tracking-[0.2em] italic text-gold-light mb-5">
            Private &amp; Confidential
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-ivory leading-tight">
            Schedule a Private Consultation
          </h1>
          <p className="mt-6 text-ivory/60 leading-relaxed">
            Our advisors provide discreet, institutional-grade guidance for the
            acquisition of ultra-high-net-worth real estate portfolios.
          </p>

          {submitted ? (
            <div className="mt-12 border border-gold/30 px-6 py-8">
              <p className="font-serif text-xl text-gold-light">
                Your request has been received.
              </p>
              <p className="mt-3 text-sm text-ivory/60 leading-relaxed">
                A member of our advisory team will contact you within one
                business day to arrange a confidential consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-7">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-gold/70 mb-2">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Enter your legal name"
                  className="w-full bg-transparent border-b border-ivory/30 pb-3 text-ivory placeholder:text-ivory/25 outline-none focus:border-gold"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-gold/70 mb-2">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="principal@firm.com"
                    className="w-full bg-transparent border-b border-ivory/30 pb-3 text-ivory placeholder:text-ivory/25 outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-gold/70 mb-2">
                    Phone Number
                  </label>
                  <div className="flex items-baseline gap-2 border-b border-ivory/30 pb-3">
                    <span className="text-ivory/50 text-sm">+234</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="000 000 0000"
                      className="w-full bg-transparent text-ivory placeholder:text-ivory/25 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-gold/70 mb-2">
                  Property Interest
                </label>
                <select
                  value={form.interest}
                  onChange={update("interest")}
                  className="w-full bg-transparent border-b border-ivory/30 pb-3 text-ivory outline-none focus:border-gold"
                >
                  <option value="" className="bg-charcoal">
                    Select a portfolio category
                  </option>
                  <option value="waterfront" className="bg-charcoal">
                    Waterfront &amp; Island Estates
                  </option>
                  <option value="penthouse" className="bg-charcoal">
                    Penthouse &amp; Sky Residences
                  </option>
                  <option value="commercial" className="bg-charcoal">
                    Commercial &amp; Mixed-Use
                  </option>
                  <option value="offmarket" className="bg-charcoal">
                    Off-Market Opportunities
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-gold/70 mb-2">
                  Confidential Notes
                </label>
                <textarea
                  value={form.notes}
                  onChange={update("notes")}
                  placeholder="Briefly describe your requirements..."
                  rows={3}
                  className="w-full bg-transparent border-b border-ivory/30 pb-3 text-ivory placeholder:text-ivory/25 outline-none focus:border-gold resize-none"
                />
                {form.notes.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleParseNotes}
                    disabled={parsing}
                    className="mt-3 text-xs uppercase tracking-[0.15em] text-gold-light hover:text-ivory transition-colors disabled:opacity-50"
                  >
                    {parsing ? "Reading notes..." : "Preview AI Summary"}
                  </button>
                )}
                {parseError && (
                  <p className="mt-2 text-xs text-red-300/80">{parseError}</p>
                )}
                <ParsedNotesCard data={parsedNotes} />
              </div>

              <button
                type="submit"
                className="w-full bg-ivory text-charcoal text-xs uppercase tracking-[0.2em] py-5 mt-4 hover:bg-gold-light transition-colors"
              >
                Request Consultation
              </button>

              <p className="text-xs text-ivory/30 uppercase tracking-[0.1em] pt-4">
                Strictly Confidential &nbsp;&middot;&nbsp; Est. 2015
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
