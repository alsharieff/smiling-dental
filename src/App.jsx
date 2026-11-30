import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { CLINIC_INFO, SCHEMA_GRAPH } from "./data/clinicData";

const TODAY_STR = new Date().toISOString().split("T")[0];

// Layout sections
import Header from "./components/sections/Header";
import HeroSection from "./components/sections/HeroSection";
import StatsSection from "./components/sections/StatsSection";
import ServicesSection from "./components/sections/ServicesSection";
import AboutSection from "./components/sections/AboutSection";
import DoctorsSection from "./components/sections/DoctorsSection";
import WhyChooseUsSection from "./components/sections/WhyChooseUsSection";
import ProcessSection from "./components/sections/ProcessSection";
import AppointmentSection from "./components/sections/AppointmentSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import FaqSection from "./components/sections/FaqSection";
import ContactSection from "./components/sections/ContactSection";
import CtaBanner from "./components/sections/CtaBanner";
import Footer from "./components/sections/Footer";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "b25c7bcd-0b37-49bf-bdfb-8f96430db115",
          subject: `New Dental Appointment: ${formData.name} (${formData.service})`,
          from_name: "Smiling Dental Makati",
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email,
          Service: formData.service,
          Doctor: formData.doctor,
          "Preferred Date": formData.date,
          "Preferred Time": formData.time,
          Notes: formData.notes || "None",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.message || "Failed to send booking. Please try again.",
        );
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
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

      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        navLinks={navLinks}
      />

      <main id="main-content">
        <HeroSection />
        <StatsSection />
        <ServicesSection prefillBooking={prefillBooking} />
        <AboutSection />
        <DoctorsSection prefillBooking={prefillBooking} />
        <WhyChooseUsSection />
        <ProcessSection />
        <AppointmentSection
          formData={formData}
          setFormData={setFormData}
          submitted={submitted}
          setSubmitted={setSubmitted}
          loading={loading}
          errorMsg={errorMsg}
          handleSubmit={handleSubmit}
          todayStr={TODAY_STR}
        />
        <TestimonialsSection />
        <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <ContactSection />
        <CtaBanner />
      </main>

      <Footer navLinks={navLinks} />
    </>
  );
}
