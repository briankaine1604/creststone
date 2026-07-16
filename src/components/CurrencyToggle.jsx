import { useCurrency } from "../context/CurrencyContext";

export default function CurrencyToggle({ className = "" }) {
  const { currency, setCurrency, rateSource } = useCurrency();

  return (
    <div
      className={`flex items-center border border-gold/30 rounded-full p-0.5 ${className}`}
      title={rateSource === "live" ? "Live exchange rate" : "Estimated exchange rate"}
    >
      {["NGN", "USD"].map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className={`text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 rounded-full transition-colors ${
            currency === c
              ? "bg-gold text-charcoal"
              : "text-ivory/60 hover:text-ivory"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
