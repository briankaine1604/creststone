import { useState } from "react";

import { listings } from "../data/content";
import ChatPanel from "./chatPanel";

export default function Concierge() {
  const [open, setOpen] = useState(false);

  const lean = listings.map(
    ({ id, name, neighborhood, priceUsd, beds, baths, sqm, available }) => ({
      id,
      name,
      neighborhood,
      priceUsd,
      beds,
      baths,
      sqm,
      available,
    }),
  );

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {open && (
        <div className="mb-3 w-[320px] bg-charcoal shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ivory/15">
            <p className="text-xs uppercase tracking-[0.15em] text-gold-light">
              CrestStone Concierge
            </p>
            <button
              onClick={() => setOpen(false)}
              className="text-ivory/50 hover:text-ivory text-sm"
            >
              &times;
            </button>
          </div>
          <ChatPanel
            mode="concierge"
            contextPayload={{ listings: lean }}
            placeholder="Ask about the portfolio..."
            emptyText="Ask about neighborhoods, listings, or how to get started."
            tone="dark"
          />
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 rounded-full bg-gold-deep text-ivory flex items-center justify-center shadow-lg hover:bg-charcoal transition-colors"
        aria-label="Open concierge chat"
      >
        {open ? "\u00D7" : "\u2726"}
      </button>
    </div>
  );
}
