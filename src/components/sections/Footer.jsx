import { ToothLogo } from "../ui/ToothLogo";
import { SERVICES, CLINIC_INFO } from "../../data/clinicData";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ navLinks }) {
  return (
    <footer className="bg-dental-dark pb-8 pt-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-2.5">
              <ToothLogo white />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-bold text-white">
                  {CLINIC_INFO.name}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-white/60">
                  Makati City Dental Clinic
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Your trusted dental clinic in Makati City. We offer
              comprehensive dental care — from routine check-ups to full smile
              makeovers — for the whole family.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-dental-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Our Services in Makati
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="transition hover:text-dental-mint"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* NAP Contact */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Visit Us in Makati
            </h3>
            <address className="space-y-3 not-italic text-sm text-white/60">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dental-mint" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.street}, {CLINIC_INFO.city},{" "}
                  {CLINIC_INFO.region} {CLINIC_INFO.postal}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-dental-mint" aria-hidden="true" />
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="hover:text-dental-mint"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-dental-mint" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-dental-mint"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-dental-mint" aria-hidden="true" />
                <span>
                  Mon–Fri: 8:00 AM – 6:00 PM
                  <br />
                  Saturday: 9:00 AM – 3:00 PM
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {CLINIC_INFO.name}. All rights
            reserved. • Dental Clinic in Makati City, Metro Manila,
            Philippines.
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="hover:text-white">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#contact" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
