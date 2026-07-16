export default function ParsedNotesCard({ data }) {
  if (!data) return null;

  return (
    <div className="mt-4 border border-gold/25 p-5 bg-charcoal-light/40">
      <p className="text-[11px] uppercase tracking-[0.15em] text-gold-light mb-3">
        AI-Read Summary &mdash; For Advisor Review
      </p>
      <p className="text-sm text-ivory/80 leading-relaxed mb-4">
        {data.summary}
      </p>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
        <Field label="Budget" value={data.budget} />
        <Field label="Timeline" value={data.timeline} />
        <Field label="Property Type" value={data.propertyType} />
        <Field label="Neighborhood" value={data.neighborhoodPreference} />
      </dl>

      {data.mustHaves?.length > 0 && (
        <div className="mt-4">
          <dt className="text-charcoal/50 uppercase tracking-[0.1em] text-[11px] text-ivory/40 mb-2">
            Must-Haves
          </dt>
          <div className="flex flex-wrap gap-2">
            {data.mustHaves.map((item) => (
              <span
                key={item}
                className="text-xs text-ivory/70 border border-ivory/20 px-2.5 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.1em] text-ivory/40 mb-1">
        {label}
      </dt>
      <dd className="text-ivory/80">{value || "\u2014"}</dd>
    </div>
  );
}
