// Formats a raw number into an abbreviated currency string, e.g.
// 1200000000 -> "1.2B", 950000 -> "950K"
function abbreviate(amount) {
  if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)}M`;
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)}K`;
  return `${amount}`;
}

export function formatUsd(amountUsd) {
  return `$${abbreviate(amountUsd)}`;
}

export function formatNaira(amountUsd, rate) {
  const naira = amountUsd * rate;
  return `\u20A6${abbreviate(naira)}`;
}

// Fallback used if the live rate fetch fails or hasn't resolved yet.
// Kept intentionally close to real-world NGN/USD levels so the UI
// never shows an implausible number.
export const FALLBACK_NGN_PER_USD = 1600;
