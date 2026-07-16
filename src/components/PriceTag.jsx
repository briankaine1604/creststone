import { useCurrency } from "../context/CurrencyContext";
import { formatNaira, formatUsd } from "../lib/currency";

/**
 * Renders a listing price in the globally selected currency, with the
 * other currency shown as a smaller secondary reference.
 *
 * `tone` should match the background it sits on: "dark" for charcoal
 * sections (uses the lighter gold), "light" for ivory sections (uses
 * the deeper gold, which stays legible against ivory).
 */
export default function PriceTag({ priceUsd, size = "base", tone = "light", className = "" }) {
  const { currency, rate } = useCurrency();

  const primary = currency === "NGN" ? formatNaira(priceUsd, rate) : formatUsd(priceUsd);
  const secondary = currency === "NGN" ? `${formatUsd(priceUsd)} USD` : `${formatNaira(priceUsd, rate)} NGN`;

  const primarySize = size === "lg" ? "text-2xl md:text-3xl" : "text-base";
  const primaryColor = tone === "dark" ? "text-gold-light" : "text-gold-deep";
  const secondaryColor = tone === "dark" ? "text-ivory/45" : "text-charcoal/40";

  return (
    <span className={`inline-flex items-baseline gap-x-3 gap-y-1 flex-wrap ${className}`}>
      <span className={`font-serif ${primarySize} ${primaryColor}`}>{primary}</span>
      <span className={`text-sm ${secondaryColor}`}>{secondary}</span>
    </span>
  );
}
