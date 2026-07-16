import { useState } from "react";
import ChatPanel from "./chatPanel";

export default function ListingChat({ listing }) {
  const [open, setOpen] = useState(false);

  const lean = {
    name: listing.name,
    neighborhood: listing.neighborhood,
    tagline: listing.tagline,
    priceUsd: listing.priceUsd,
    beds: listing.beds,
    baths: listing.baths,
    sqm: listing.sqm,
  };

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="text-xs uppercase tracking-[0.15em] text-gold-deep hover:text-charcoal transition-colors"
      >
        {open ? "Close Chat" : `Ask About ${listing.name}`}
      </button>

      {open && (
        <div className="mt-4 max-w-md">
          <ChatPanel
            mode="listing-chat"
            contextPayload={{ listing: lean }}
            placeholder="Ask a question about this property..."
            emptyText="Ask about layout, price, neighborhood, or anything else on this listing."
            tone="light"
          />
        </div>
      )}
    </div>
  );
}
