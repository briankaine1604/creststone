import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 mt-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <p className="font-serif text-2xl tracking-[0.06em] text-ivory">
              CrestStone
              <br />
              Estates
            </p>
            <p className="mt-4 text-sm text-ivory/50 leading-relaxed max-w-xs">
              A private real estate advisory serving Lagos's most distinguished
              addresses.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold/80 mb-4">
              Navigate
            </p>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-ivory transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/advisory"
                  className="hover:text-ivory transition-colors"
                >
                  Advisory
                </Link>
              </li>
              <li>
                <Link
                  to="/journal"
                  className="hover:text-ivory transition-colors"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-ivory transition-colors"
                >
                  Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold/80 mb-4">
              Collections
            </p>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li>Banana Island</li>
              <li>Old Ikoyi</li>
              <li>Eko Atlantic</li>
              <li>Lekki Phase 1</li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold/80 mb-4">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li>1 Kingsway Road, Ikoyi</li>
              <li>Lagos, Nigeria</li>
              <li>inquire@creststoneestates.com</li>
              <li>+234 1 000 0000</li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14 mb-8" />

        <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-ivory/40 uppercase tracking-[0.1em]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>
              &copy; {new Date().getFullYear()} CrestStone Estates. All rights
              reserved.
            </p>
            <Link
              to="/advisor-tools/dossier"
              className="hover:text-ivory/70 transition-colors"
            >
              Dossier Assistant
            </Link>
            <Link
              to="/advisor-tools/checklist"
              className="hover:text-ivory/70 transition-colors"
            >
              Checklist Generator
            </Link>
          </div>
          <div className="flex gap-6">
            <span className="hover:text-ivory/70 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-ivory/70 transition-colors cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-ivory/70 transition-colors cursor-pointer">
              Accessibility
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
