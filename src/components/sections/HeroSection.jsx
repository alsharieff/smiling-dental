import { Calendar, ArrowRight, ShieldCheck, Check, Clock } from "lucide-react";

export default function HeroSection() {
  return (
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
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-dental-500 transition hover:bg-dental-50"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Trust Strip */}
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-gray-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-dental-500" aria-hidden="true" />
              <span>PRC Licensed Dentists</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-dental-500" aria-hidden="true" />
              <span>HMO & PhilHealth Accepted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="tracking-wider text-amber-500">★★★★★</span>
              <span>500+ Makati Reviews</span>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg aspect-hero">
          <img
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80&auto=format&fit=crop"
            alt="Friendly dentist smiling at patient in modern Makati clinic"
            loading="eager"
            decoding="async"
            width="800"
            height="450"
            className="w-full h-full object-cover shadow-2xl"
          />

          {/* Floating Card Top */}
          <div className="animate-float absolute -left-3 top-6 hidden items-center gap-2.5 rounded-2xl bg-white p-3.5 shadow-xl sm:flex">
            <Clock className="h-5 w-5 text-dental-500" aria-hidden="true" />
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
                aria-hidden="true"
                className="h-7 w-7 rounded-full border-2 border-white"
                width="32"
                height="32"
                loading="lazy"
              />
              <img
                src="https://i.pravatar.cc/32?img=5"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 rounded-full border-2 border-white"
                width="32"
                height="32"
                loading="lazy"
              />
              <img
                src="https://i.pravatar.cc/32?img=12"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 rounded-full border-2 border-white"
                width="32"
                height="32"
                loading="lazy"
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
  );
}
