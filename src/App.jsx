import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  Phone,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Check,
  Clock,
  MapPin,
  Mail,
  Menu,
  X,
  GraduationCap,
  Award,
  ChevronDown,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import {
  CLINIC_INFO,
  SERVICES,
  DOCTORS,
  WHY_CHOOSE_US,
  PROCESS_STEPS,
  TESTIMONIALS,
  FAQS,
  SCHEMA_GRAPH,
} from "./data/clinicData";

const ToothLogo = ({ white = false }) => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 34 34"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="17"
      cy="17"
      r="17"
      fill={white ? "rgba(255,255,255,0.15)" : "#c3ead9"}
    />
    <path
      d="M10 11c0-2.5 2-4 4-4 1.1 0 2 .6 3 1.2C18 7.6 18.9 7 20 7c2 0 4 1.5 4 4 0 2-.8 4-1.5 7-.4 1.8-.8 4.5-1.5 5.5-.4.6-1 .5-1.5 0-.4-.4-.6-1.5-1-2.5-.3-.8-.8-1.3-1.5-1.3s-1.2.5-1.5 1.3c-.4 1-.6 2.1-1 2.5-.5.5-1.1.6-1.5 0-.7-1-1.1-3.7-1.5-5.5C10.8 15 10 13 10 11Z"
      fill={white ? "#ffffff" : "#2a7a56"}
    />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    doctor: "No preference",
    date: "",
    time: "Any time",
    notes: "",
    consent: false,
  });

  const prefillBooking = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
    const el = document.getElementById("appointment");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#doctors", label: "Our Doctors" },
    { href: "#why-us", label: "Why Us" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <Helmet>
        <title>{`${CLINIC_INFO.name} — ${CLINIC_INFO.tagline}`}</title>
        <meta name="description" content={CLINIC_INFO.description} />
        <meta name="geo.region" content="PH-00" />
        <meta
          name="geo.placename"
          content="Makati City, Metro Manila, Philippines"
        />
        <meta
          name="geo.position"
          content={`${CLINIC_INFO.lat};${CLINIC_INFO.lng}`}
        />
        <meta
          property="og:title"
          content={`${CLINIC_INFO.name} — ${CLINIC_INFO.tagline}`}
        />
        <meta property="og:description" content={CLINIC_INFO.description} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(SCHEMA_GRAPH)}
        </script>
      </Helmet>

      {/* HEADER */}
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
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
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
              <Phone className="h-3.5 w-3.5" />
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
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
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

      <main id="main-content">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative overflow-hidden bg-gradient-to-br from-dental-50 via-[#e8f7ef] to-dental-bg pb-24 pt-12 sm:pt-16 lg:pb-32 lg:pt-20"
        >
          {/* Decorative Blobs */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-dental-mint/50 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-12 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            {/* Hero Copy */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-dental-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-dental-600 shadow-sm">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-500" />
                Now Accepting New Patients
              </div>

              <h1 className="mb-5 font-serif text-4xl font-bold leading-[1.1] text-dental-dark sm:text-5xl lg:text-6xl">
                Your <em className="italic text-dental-500">Healthy</em>
                <br />
                Smile Starts
                <span className="block italic text-dental-500">
                  Right Here.
                </span>
              </h1>

              <p className="mb-8 max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
                Makati City's trusted dental clinic — compassionate, modern
                dental care for the whole family. From routine check-ups to full
                smile makeovers, we're right here in Legazpi Village, Makati.
              </p>

              <div className="mb-10 flex flex-wrap gap-3.5">
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-dental-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-dental-500/25 transition hover:-translate-y-0.5 hover:bg-dental-600"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-dental-500 transition hover:bg-dental-50"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Trust Strip */}
              <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-gray-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-dental-500" />
                  <span>PRC Licensed Dentists</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-dental-500" />
                  <span>HMO & PhilHealth Accepted</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="tracking-wider text-amber-500">★★★★★</span>
                  <span>500+ Makati Reviews</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80&auto=format&fit=crop"
                alt="Friendly dentist smiling at patient in modern Makati clinic"
                className="w-full rounded-3xl object-cover shadow-2xl"
              />

              {/* Floating Card Top */}
              <div className="animate-float absolute -left-3 top-6 hidden items-center gap-2.5 rounded-2xl bg-white p-3.5 shadow-xl sm:flex">
                <Clock className="h-5 w-5 text-dental-500" />
                <div className="text-xs">
                  <strong className="block font-bold text-dental-dark">
                    Open Today
                  </strong>
                  <span className="text-gray-500">8:00 AM – 6:00 PM</span>
                </div>
              </div>

              {/* Floating Card Bottom */}
              <div className="animate-float-delayed absolute -right-2 bottom-6 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xl">
                <div className="flex -space-x-2">
                  <img
                    src="https://i.pravatar.cc/32?img=1"
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/32?img=5"
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/32?img=12"
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-white"
                  />
                </div>
                <div className="text-xs">
                  <strong className="block font-bold text-dental-dark">
                    2,400+ Happy Patients
                  </strong>
                  <span className="text-gray-500">Trusted by families</span>
                </div>
              </div>
            </div>
          </div>

          {/* Wave Divider */}
          <div className="absolute bottom-0 left-0 right-0 leading-none">
            <svg
              viewBox="0 0 1440 80"
              fill="none"
              className="h-14 w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M0 40 C240 80 480 0 720 40 C960 80 1200 0 1440 40 L1440 80 L0 80 Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="border-b border-gray-200 bg-white py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 divide-x divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-4 md:divide-y-0">
              {[
                { num: "2,400+", label: "Happy Patients" },
                { num: "12+", label: "Years Experience" },
                { num: "5", label: "Expert Dentists" },
                { num: "98%", label: "Satisfaction Rate" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center p-7 text-center transition hover:bg-dental-50/70"
                >
                  <span className="font-serif text-3xl font-bold text-dental-500 sm:text-4xl">
                    {stat.num}
                  </span>
                  <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="bg-dental-bg py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                What We Offer in Makati
              </span>
              <h2 className="mb-4 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                Comprehensive Dental
                <br />
                <em className="not-italic text-dental-500">
                  Services in Makati City
                </em>
              </h2>
              <p className="text-base text-gray-500 sm:text-lg">
                From routine cleanings to full mouth restorations — delivered
                with care, precision, and the latest technology, right here in
                Makati.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-dental-200 hover:shadow-xl"
                >
                  <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-dental-500 to-dental-mint transition-transform duration-300 group-hover:scale-x-100" />
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full ${service.accent}`}
                  >
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2.5 font-serif text-xl font-bold text-dental-dark">
                    {service.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-500">
                    {service.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => prefillBooking({ service: service.title })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-dental-500 transition-all hover:gap-2.5 hover:text-dental-600"
                  >
                    Book Now <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            {/* Image Stack */}
            <div className="relative mx-auto w-full max-w-md">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500&q=80&auto=format&fit=crop"
                alt="Dentist performing a procedure with modern equipment"
                className="w-full rounded-3xl object-cover shadow-2xl"
              />
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80&auto=format&fit=crop"
                alt="Modern dental clinic interior"
                className="absolute -bottom-5 -right-4 hidden w-44 rounded-2xl border-4 border-white object-cover shadow-xl sm:block"
              />
              <div className="absolute -top-4 right-3 flex items-center gap-2.5 rounded-2xl border border-dental-100 bg-white px-4 py-3 shadow-lg">
                <Award className="h-6 w-6 text-dental-500" />
                <div className="text-xs">
                  <strong className="block font-bold text-dental-dark">
                    ADA Accredited
                  </strong>
                  <span className="text-gray-500">Since 2012</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                About Our Practice
              </span>
              <h2 className="mb-4 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                More Than a Clinic —
                <br />
                <em className="not-italic text-dental-500">
                  A Community of Care
                </em>
              </h2>
              <p className="mb-4 text-gray-600">
                At{" "}
                <strong className="text-dental-dark">{CLINIC_INFO.name}</strong>
                , we believe every patient in Makati deserves a personalized
                experience. Our team of PRC-licensed dental professionals
                combines clinical expertise with genuine compassion to deliver
                outstanding care in the heart of Makati City.
              </p>
              <p className="mb-6 text-gray-600">
                Founded in 2012, we've grown into one of the most trusted names
                for families across Makati, Legazpi Village, BGC, Rockwell, and
                surrounding Metro Manila areas. Our state-of-the-art clinic on
                Sen. Gil Puyat Avenue is equipped with digital X-rays, 3D
                scanning, and laser dentistry technology.
              </p>

              <ul className="mb-8 space-y-3">
                {[
                  "Digital X-rays with 90% less radiation",
                  "Same-day emergency appointments available",
                  "Flexible payment plans & HMO insurance accepted",
                  "Multilingual staff & accessible facilities",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-medium text-gray-700"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dental-100 text-xs font-bold text-dental-600">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#appointment"
                  className="rounded-full bg-dental-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-dental-600"
                >
                  Book a Visit
                </a>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-dental-500 px-6 py-3 text-sm font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DOCTORS SECTION */}
        <section id="doctors" className="bg-dental-bg py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                Meet the Team
              </span>
              <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                Our Expert{" "}
                <em className="not-italic text-dental-500">Dental Doctors</em>
              </h2>
              <p className="text-gray-500">
                Passionate professionals dedicated to your oral health and your
                confidence.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.name}
                  className={`relative overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    doc.featured
                      ? "border-dental-500 ring-1 ring-dental-500"
                      : "border-gray-200"
                  }`}
                >
                  {doc.featured && (
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-dental-500 px-3 py-1 text-xs font-bold text-white">
                      Lead Doctor
                    </span>
                  )}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={doc.img}
                      alt={doc.name}
                      className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-dental-600 backdrop-blur">
                      {doc.specialty}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-bold text-dental-dark">
                      {doc.name}
                    </h3>
                    <p className="mb-3 text-sm font-semibold text-dental-500">
                      {doc.title}
                    </p>
                    <p className="mb-4 text-sm leading-relaxed text-gray-500">
                      {doc.bio}
                    </p>
                    <div className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
                      <GraduationCap className="h-4 w-4 text-dental-500" />
                      <span>{doc.education}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => prefillBooking({ doctor: doc.name })}
                      className="rounded-full border-2 border-dental-500 px-4 py-2 text-xs font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
                    >
                      Book with Doctor
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section
          id="why-us"
          className="border-y border-dental-100 bg-dental-50 py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                Why Choose Us
              </span>
              <h2 className="mb-4 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                The{" "}
                <em className="not-italic text-dental-500">Smiling Dental</em>
                <br />
                Difference
              </h2>
              <p className="mb-6 text-gray-600">
                We go beyond routine care. Here's why thousands of patients
                choose us and keep coming back.
              </p>
              <a
                href="#appointment"
                className="inline-block rounded-full bg-dental-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-dental-600"
              >
                Schedule Today
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-dental-200 hover:shadow-md"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-dental-dark">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section id="process" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-14 max-w-xl text-center">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                Simple Steps
              </span>
              <h2 className="font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                Your Journey to a{" "}
                <em className="not-italic text-dental-500">Perfect Smile</em>
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-dental-500 to-dental-600 font-serif text-xl font-bold text-white shadow-lg shadow-dental-500/25 transition hover:scale-110">
                    {step.num}
                  </div>
                  <h3 className="mb-2 font-serif text-lg font-bold text-dental-dark">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPOINTMENT BOOKING SECTION */}
        <section
          id="appointment"
          className="bg-gradient-to-br from-dental-600 via-dental-500 to-[#3aa876] py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
            {/* Left Info */}
            <div className="text-white lg:col-span-5">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
                Book Online
              </span>
              <h2 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
                Ready to Get Your{" "}
                <em className="not-italic text-emerald-200">Best Smile?</em>
              </h2>
              <p className="mb-8 text-white/85">
                Fill in the form and we'll confirm your appointment within 24
                hours. Walk-ins also welcome at our Makati clinic!
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" />
                  <div>
                    <strong className="block text-sm font-bold">
                      Opening Hours
                    </strong>
                    <span className="text-sm text-white/80">
                      Mon–Fri: 8am–6pm | Sat: 9am–3pm
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" />
                  <div>
                    <strong className="block text-sm font-bold">
                      Emergency Line
                    </strong>
                    <span className="text-sm text-white/80">
                      {CLINIC_INFO.phoneDisplay} — monitored after hours
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" />
                  <div>
                    <strong className="block text-sm font-bold">
                      Location
                    </strong>
                    <span className="text-sm text-white/80">
                      {CLINIC_INFO.street}, {CLINIC_INFO.city}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-9 lg:col-span-7">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-dental-500" />
                  <h3 className="mb-2 font-serif text-2xl font-bold text-dental-dark">
                    Appointment Request Received!
                  </h3>
                  <p className="mx-auto mb-6 max-w-md text-sm text-gray-600">
                    Thank you, <strong>{formData.name}</strong>. Our Makati
                    reception team will reach out via phone or email within 24
                    hours to confirm your{" "}
                    <strong>{formData.service || "dental"}</strong> visit on{" "}
                    <strong>{formData.date}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full bg-dental-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-dental-600"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="mb-2 font-serif text-2xl font-bold text-dental-dark">
                    Book an Appointment
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Full Name <span className="text-dental-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Juan Dela Cruz"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Phone Number <span className="text-dental-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+63 917 000 0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                      Email Address <span className="text-dental-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="juan@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Service Needed{" "}
                        <span className="text-dental-500">*</span>
                      </label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      >
                        <option value="" disabled>
                          Select a service…
                        </option>
                        <option>General Dentistry</option>
                        <option>Teeth Whitening</option>
                        <option>Dental Implants</option>
                        <option>Orthodontics</option>
                        <option>Veneers & Crowns</option>
                        <option>Emergency Dental</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Preferred Doctor
                      </label>
                      <select
                        value={formData.doctor}
                        onChange={(e) =>
                          setFormData({ ...formData, doctor: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      >
                        <option value="No preference">No preference</option>
                        {DOCTORS.map((d) => (
                          <option key={d.name} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Preferred Date{" "}
                        <span className="text-dental-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        min={todayStr}
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                        Preferred Time
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) =>
                          setFormData({ ...formData, time: e.target.value })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                      >
                        <option>Any time</option>
                        <option>8:00 AM</option>
                        <option>9:00 AM</option>
                        <option>10:00 AM</option>
                        <option>11:00 AM</option>
                        <option>1:00 PM</option>
                        <option>2:00 PM</option>
                        <option>3:00 PM</option>
                        <option>4:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-dental-dark">
                      Additional Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your dental concerns or any allergies…"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-gray-500">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-dental-500"
                    />
                    <span>
                      I agree to the Privacy Policy and consent to being
                      contacted regarding my dental appointment.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-dental-500 py-3.5 text-base font-semibold text-white shadow-lg shadow-dental-500/25 transition hover:bg-dental-600"
                  >
                    <Calendar className="h-4 w-4" />
                    Confirm Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="bg-dental-bg py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                Patient Stories
              </span>
              <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                What Our{" "}
                <em className="not-italic text-dental-500">Patients Say</em>
              </h2>
              <p className="text-gray-500">
                Don't just take our word for it — hear from people who've
                trusted us with their smiles.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="mb-3 text-lg tracking-wider text-amber-500">
                      ★★★★★
                    </div>
                    <blockquote className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                      {review.text}
                    </blockquote>
                  </div>
                  <footer className="flex items-center gap-3.5">
                    <img
                      src={review.img}
                      alt={review.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <cite className="block not-italic text-sm font-bold text-dental-dark">
                        {review.name}
                      </cite>
                      <span className="text-xs font-medium text-dental-500">
                        {review.role}
                      </span>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                FAQ
              </span>
              <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                Common <em className="not-italic text-dental-500">Questions</em>
              </h2>
              <p className="mb-6 text-gray-500">
                Everything you need to know before your first visit.
              </p>
              <a
                href="#appointment"
                className="inline-block rounded-full border-2 border-dental-500 px-5 py-2.5 text-sm font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
              >
                Ask Us Directly
              </a>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`overflow-hidden rounded-2xl border transition ${
                      isOpen
                        ? "border-dental-200 bg-dental-bg shadow-sm"
                        : "border-gray-200 bg-dental-bg"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-dental-dark sm:text-base"
                    >
                      <span className={isOpen ? "text-dental-600" : ""}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${
                          isOpen ? "rotate-180 text-dental-500" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-gray-600">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="bg-dental-bg py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-14 max-w-xl text-center">
              <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
                Contact
              </span>
              <h2 className="font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
                Visit Our{" "}
                <em className="not-italic text-dental-500">Makati Clinic</em>
              </h2>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="mb-2 text-2xl">📍</div>
                  <h3 className="mb-1 font-bold text-dental-dark">Address</h3>
                  <address className="not-italic text-sm text-gray-600">
                    {CLINIC_INFO.street}
                    <br />
                    {CLINIC_INFO.city} {CLINIC_INFO.postal}
                  </address>
                  <p className="mt-1.5 text-xs text-gray-500">
                    Near Ayala MRT Station • Accessible from BGC & Rockwell
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${CLINIC_INFO.street}, ${CLINIC_INFO.city}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium text-dental-500 underline underline-offset-4"
                  >
                    Get Directions on Google Maps →
                  </a>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="mb-2 text-2xl">📞</div>
                  <h3 className="mb-1 font-bold text-dental-dark">Phone</h3>
                  <p className="text-sm text-gray-600">
                    <a
                      href={`tel:${CLINIC_INFO.phone}`}
                      className="font-semibold text-dental-500"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="text-xs text-gray-500">
                    Emergency: monitored after hours
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="mb-2 text-2xl">🕐</div>
                  <h3 className="mb-1 font-bold text-dental-dark">
                    Clinic Hours
                  </h3>
                  <p className="text-sm text-gray-600">
                    Mon–Fri: 8:00 AM – 6:00 PM
                  </p>
                  <p className="text-sm text-gray-600">
                    Saturday: 9:00 AM – 3:00 PM
                  </p>
                  <p className="text-sm text-gray-500">Sunday: Closed</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm lg:col-span-7">
                <iframe
                  title="Smiling Dental Makati Google Map"
                  src="https://maps.google.com/maps?q=345+Sen+Gil+Puyat+Ave+Makati+City&output=embed"
                  width="100%"
                  height="420"
                  className="block border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="bg-gradient-to-br from-dental-dark to-[#1a3d2b] py-16 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
            <div>
              <h2 className="mb-2 font-serif text-2xl font-bold sm:text-3xl">
                Your Perfect Smile is{" "}
                <em className="italic text-dental-mint">One Click Away.</em>
              </h2>
              <p className="text-white/75">
                Book your free consultation today — no obligation, no pressure.
                Just better dental care.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#appointment"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-dental-600 transition hover:bg-dental-50"
              >
                Book Free Consultation
              </a>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="rounded-full border-2 border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-dental-dark pb-8 pt-16 text-white/80">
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
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dental-mint" />
                  <span>
                    {CLINIC_INFO.street}, {CLINIC_INFO.city},{" "}
                    {CLINIC_INFO.region} {CLINIC_INFO.postal}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-dental-mint" />
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="hover:text-dental-mint"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-dental-mint" />
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="hover:text-dental-mint"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-dental-mint" />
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
              © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights
              reserved. • Dental Clinic in Makati City, Metro Manila,
              Philippines.
            </p>
            <div className="flex gap-4">
              <a href="#contact" className="hover:text-white/80">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#contact" className="hover:text-white/80">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
