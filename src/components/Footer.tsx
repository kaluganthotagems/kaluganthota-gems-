import { Link } from "react-router-dom";
import { brandLogo, defaultAuthor } from "../data/articles";
import {
  COMPANY_CREDENTIALS,
  SALES_AGREEMENT_PDF,
  WHOLESALE_PRICE_LIST_PDF,
} from "../data/wholesale";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper py-12 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src={brandLogo}
                alt="Kaluganthota Gems logo"
                className="h-14 w-14 rounded-full object-cover shrink-0 shadow-xs"
              />
              <span className="font-serif text-xl font-semibold tracking-tight text-ink">
                {defaultAuthor.company}
              </span>
            </div>
            <p className="text-sm text-ink-light max-w-xs leading-relaxed">
              {defaultAuthor.bio}
            </p>
            <p className="text-xs text-ink-light max-w-xs leading-relaxed">
              {defaultAuthor.address}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-ink">Explore</h4>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              <Link to="/" className="text-sm text-ink-light hover:text-accent transition-colors">
                Journal
              </Link>
              <Link to="/?category=Sapphires" className="text-sm text-ink-light hover:text-accent transition-colors">
                Sapphires
              </Link>
              <Link to="/?category=Rough" className="text-sm text-ink-light hover:text-accent transition-colors">
                Rough Parcels
              </Link>
              <Link to="/?category=Export" className="text-sm text-ink-light hover:text-accent transition-colors">
                Export &amp; Compliance
              </Link>
              <Link to="/wholesale" className="text-sm text-ink-light hover:text-accent transition-colors">
                Wholesale &amp; Shipping
              </Link>
              <a
                href={WHOLESALE_PRICE_LIST_PDF}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink-light hover:text-accent transition-colors"
              >
                Price List (PDF)
              </a>
              <a
                href={SALES_AGREEMENT_PDF}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink-light hover:text-accent transition-colors"
              >
                Buyer Agreement (PDF)
              </a>
              <Link to="/photography" className="text-sm text-ink-light hover:text-accent transition-colors">
                Gallery
              </Link>
              <Link to="/about" className="text-sm text-ink-light hover:text-accent transition-colors">
                About
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-ink">Direct Contact</h4>
            <nav className="flex flex-col gap-2" aria-label="Contact links">
              <a href={defaultAuthor.phoneHref} className="text-sm text-ink-light hover:text-accent transition-colors tabular-nums">
                Tel / WhatsApp: {defaultAuthor.phone}
              </a>
              <a href={`mailto:${defaultAuthor.email}`} className="text-sm text-ink-light hover:text-accent transition-colors">
                MD: {defaultAuthor.email}
              </a>
              <a href={`mailto:${defaultAuthor.salesEmail}`} className="text-sm text-ink-light hover:text-accent transition-colors">
                Sales: {defaultAuthor.salesEmail}
              </a>
              <a href={`mailto:${defaultAuthor.generalEmail}`} className="text-sm text-ink-light hover:text-accent transition-colors">
                {defaultAuthor.generalEmail}
              </a>
              <a href={defaultAuthor.website} target="_blank" rel="noreferrer" className="text-sm text-accent hover:text-ink transition-colors">
                kaluganthotagems.lk
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row text-center sm:text-left">
          <p className="text-xs text-ink-light">
            &copy; {new Date().getFullYear()} {defaultAuthor.company}. All rights reserved.
          </p>
          <p className="text-xs text-ink-light max-w-md sm:text-right">
            Gem Dealer Licence No. {COMPANY_CREDENTIALS.licenceNo} · Tax ID {COMPANY_CREDENTIALS.taxNo} · {defaultAuthor.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
