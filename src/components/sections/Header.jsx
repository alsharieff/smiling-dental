import { Phone, Menu, X } from "lucide-react";
import { ToothLogo } from "../ui/ToothLogo";
import { CLINIC_INFO } from "../../data/clinicData";

export default function Header({
  mobileMenuOpen,
  setMobileMenuOpen,
  navLinks,
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-dental-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5">
          <ToothLogo />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-bold text-dental-dark">
              {CLINIC_INFO.name}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
              Makati City Dental Care
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-dental-50 hover:text-dental-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="hidden items-center gap-1.5 rounded-full border-2 border-dental-500 px-3.5 py-1.5 text-sm font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {CLINIC_INFO.phoneDisplay}
          </a>
          <a
            href="#appointment"
            className="hidden rounded-full bg-dental-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-dental-600 sm:inline-flex"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-dental-dark hover:bg-dental-50 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-5 shadow-lg lg:hidden">
          <ul className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-gray-800 hover:bg-dental-50 hover:text-dental-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full rounded-full bg-dental-500 py-3 text-center text-sm font-semibold text-white"
              >
                Book Appointment
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
