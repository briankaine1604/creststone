/**
 * Purely presentational control for triggering/clearing proximity sort.
 * The actual geolocation call lives in the parent page via useGeolocation,
 * so this component just reflects status and forwards clicks.
 */
export default function NearMeButton({
  status,
  active,
  onRequest,
  onClear,
  className = "",
}) {
  function handleClick() {
    if (active) {
      onClear();
    } else {
      onRequest();
    }
  }

  const label =
    status === "loading"
      ? "Locating..."
      : status === "denied"
        ? "Location Unavailable"
        : status === "unsupported"
          ? "Location Not Supported"
          : active
            ? "Showing Nearest First \u00D7"
            : "Find Properties Near Me";

  return (
    <button
      onClick={handleClick}
      disabled={status === "loading"}
      className={`text-xs uppercase tracking-[0.15em] border px-4 py-2 transition-colors disabled:opacity-50 ${
        active
          ? "bg-gold-deep text-ivory border-gold-deep"
          : "border-charcoal/30 text-charcoal/70 hover:border-gold-deep hover:text-gold-deep"
      } ${className}`}
    >
      {label}
    </button>
  );
}
