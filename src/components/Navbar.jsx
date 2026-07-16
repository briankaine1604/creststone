import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import CurrencyToggle from "./CurrencyToggle";

const links = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/advisory", label: "Advisory" },
  { to: "/journal", label: "Journal" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/92 backdrop-blur-md border-b border-gold/10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-20 flex items-center justify-between">
        <Link
          to="/"
          className="font-serif text-xl md:text-2xl tracking-[0.08em] text-ivory"
          onClick={() => setOpen(false)}
        >
          CRESTSTONE ESTATES
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-gold-light"
                    : "text-ivory/70 hover:text-ivory"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <CurrencyToggle />
          <Link
            to="/contact"
            className="border border-gold/60 text-ivory text-xs uppercase tracking-[0.18em] px-5 py-2.5 hover:bg-gold hover:text-charcoal hover:border-gold transition-colors"
          >
            Schedule Consultation
          </Link>
        </nav>

        <button
          className="md:hidden text-ivory"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-px bg-ivory transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`h-px bg-ivory transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`h-px bg-ivory transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-charcoal border-t border-gold/20 px-6 py-8 flex flex-col gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm uppercase tracking-[0.18em] ${
                  isActive ? "text-gold-light" : "text-ivory/80"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <CurrencyToggle className="self-start" />
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="border border-gold/60 text-ivory text-xs uppercase tracking-[0.18em] px-5 py-3 text-center"
          >
            Schedule Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
