import { createContext, useContext, useEffect, useState } from "react";
import { FALLBACK_NGN_PER_USD } from "../lib/currency";

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("NGN"); // "NGN" | "USD"
  const [rate, setRate] = useState(FALLBACK_NGN_PER_USD);
  const [rateSource, setRateSource] = useState("estimated"); // "live" | "estimated"

  useEffect(() => {
    let cancelled = false;

    async function fetchRate() {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) throw new Error("FX fetch failed");
        const data = await res.json();
        const ngn = data?.rates?.NGN;
        if (!cancelled && typeof ngn === "number" && ngn > 0) {
          setRate(ngn);
          setRateSource("live");
        }
      } catch {
        // Silently keep the fallback rate — this is a portfolio demo,
        // not a trading desk, so a stale/estimated rate is fine as long
        // as we're honest about it in the UI.
        if (!cancelled) setRateSource("estimated");
      }
    }

    fetchRate();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rate, rateSource }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within a CurrencyProvider");
  return ctx;
}
