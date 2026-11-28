import { Calendar, CheckCircle2 } from "lucide-react";
import { Phone, MapPin } from "lucide-react";
import { DOCTORS, CLINIC_INFO } from "../../data/clinicData";

export default function AppointmentSection({
  formData,
  setFormData,
  submitted,
  setSubmitted,
  loading,
  errorMsg,
  handleSubmit,
  todayStr,
}) {
  return (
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
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" aria-hidden="true" />
              <div>
                <strong className="block text-sm font-bold">
                  Opening Hours
                </strong>
                <span className="text-sm text-white">
                  Mon–Fri: 8am–6pm | Sat: 9am–3pm
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" aria-hidden="true" />
              <div>
                <strong className="block text-sm font-bold">
                  Emergency Line
                </strong>
                <span className="text-sm text-white">
                  {CLINIC_INFO.phoneDisplay} — monitored after hours
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-dental-mint" aria-hidden="true" />
              <div>
                <strong className="block text-sm font-bold">
                  Location
                </strong>
                <span className="text-sm text-white">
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
              <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-dental-500" aria-hidden="true" />
              <div role="status" aria-live="polite" className="sr-only">
                Appointment request received. Thank you, {formData.name}. Our
                Makati reception team will reach out via phone or email within
                24 hours to confirm your{" "}
                {formData.service || "dental"} visit on {formData.date}.
              </div>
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

              {errorMsg && (
                <p
                  id="form-error"
                  role="alert"
                  aria-live="assertive"
                  className="rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-600"
                >
                  {errorMsg}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Full Name <span className="text-dental-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
                    placeholder="Juan Dela Cruz"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Phone Number <span className="text-dental-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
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
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                  Email Address <span className="text-dental-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  aria-invalid={!!errorMsg}
                  aria-describedby="form-error"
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
                  <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Service Needed <span className="text-dental-500">*</span>
                  </label>
                  <select
                    id="service"
                    required
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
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
                  <label htmlFor="doctor" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Preferred Doctor
                  </label>
                  <select
                    id="doctor"
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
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
                  <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Preferred Date <span className="text-dental-500">*</span>
                  </label>
                  <input
                    id="date"
                    type="date"
                    required
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
                    min={todayStr}
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    aria-invalid={!!errorMsg}
                    aria-describedby="form-error"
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
                <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold text-dental-dark">
                  Additional Notes
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  aria-invalid={!!errorMsg}
                  aria-describedby="form-error"
                  placeholder="Tell us about your dental concerns or any allergies…"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-dental-dark focus:border-dental-500 focus:outline-none focus:ring-2 focus:ring-dental-500/20"
                />
              </div>

              <label htmlFor="consent" className="flex items-start gap-2.5 text-xs text-gray-500">
                <input
                  id="consent"
                  type="checkbox"
                  required
                  aria-invalid={!!errorMsg}
                  aria-describedby="form-error"
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-dental-500"
                />
                <span>
                  I agree to the Privacy Policy and consent to being contacted
                  regarding my dental appointment.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-dental-500 py-3.5 text-base font-semibold text-white shadow-lg shadow-dental-500/25 transition hover:bg-dental-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Calendar aria-hidden="true" className="h-4 w-4" />
                {loading ? "Sending Request..." : "Confirm Appointment"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}


