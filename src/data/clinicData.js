export const CLINIC_INFO = {
  name: "Smiling Dental",
  legalName: "Smiling Dental Clinic, Inc.",
  tagline: "Trusted Dental Clinic in Makati City",
  description:
    "Smiling Dental is Makati City's trusted dental clinic. Teeth whitening, implants, braces & emergency dental care in Legazpi Village. Book today!",
  url: "https://smilingdental.com.ph/",
  phone: "+63-2-8123-4567",
  phoneDisplay: "(02) 8123-4567",
  email: "hello@smilingdental.com.ph",
  street: "345 Sen. Gil Puyat Avenue, Legazpi Village",
  city: "Makati City",
  region: "Metro Manila",
  postal: "1229",
  country: "PH",
  lat: 14.5563,
  lng: 121.017,
  facebook: "https://www.facebook.com/smilingdentalmakati",
  instagram: "https://www.instagram.com/smilingdentalmakati",
  whatsapp: "https://wa.me/63281234567",
};

import GeneralDentistryImg from "../assets/general-dentistry.webp";
import TeethWhiteningImg from "../assets/teeth-whitening.webp";
import DentalImplantsImg from "../assets/dental-implants.webp";
import OrthodonticsImg from "../assets/orthodontics.webp";
import VeneersCrownsImg from "../assets/veneers-crowns.webp";
import EmergencyDentalImg from "../assets/emergency-dental.webp";

export const SERVICES = [
  {
    title: "General Dentistry",
    desc: "Routine check-ups, professional cleanings, fillings, and preventive care to keep your smile healthy year-round.",
    accent: "bg-dental-50 text-dental-500",
    img: GeneralDentistryImg,
  },
  {
    title: "Teeth Whitening",
    desc: "Professional in-office and take-home whitening systems for a noticeably brighter smile in as little as one visit.",
    accent: "bg-amber-50 text-amber-600",
    img: TeethWhiteningImg,
  },
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacements that restore your ability to eat, speak, and smile with confidence.",
    accent: "bg-purple-50 text-purple-600",
    img: DentalImplantsImg,
  },
  {
    title: "Orthodontics",
    desc: "Traditional braces and clear aligner therapy to straighten teeth and correct bite issues for all ages.",
    accent: "bg-pink-50 text-pink-600",
    img: OrthodonticsImg,
  },
  {
    title: "Veneers & Crowns",
    desc: "Custom-crafted porcelain veneers and crowns to reshape, protect, and beautify damaged or discolored teeth.",
    accent: "bg-blue-50 text-blue-600",
    img: VeneersCrownsImg,
  },
  {
    title: "Emergency Dental",
    desc: "Same-day emergency appointments for toothaches, broken teeth, lost crowns, and other urgent dental needs.",
    accent: "bg-emerald-50 text-emerald-600",
    img: EmergencyDentalImg,
  },
];

export const DOCTORS = [
  {
    name: "Dr. Sarah Mitchell, DDS",
    title: "Cosmetic & General Dentist",
    specialty: "Lead Dentist",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop&crop=face",
    bio: "15+ years transforming smiles. Specializes in aesthetic dentistry, veneers, and full-mouth reconstruction.",
    education: "Harvard School of Dental Medicine",
    featured: true,
  },
  {
    name: "Dr. James Okonkwo, DMD",
    title: "Orthodontist",
    specialty: "Braces & Aligners",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop&crop=face",
    bio: "Expert in Invisalign, lingual braces, and pediatric orthodontics with over 10 years of experience.",
    education: "NYU College of Dentistry",
    featured: false,
  },
  {
    name: "Dr. Priya Sharma, DDS",
    title: "Implant Specialist",
    specialty: "Implants & Surgery",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop&crop=face",
    bio: "Board-certified oral surgeon with a focus on minimally invasive dental implants and bone grafting.",
    education: "UCLA School of Dentistry",
    featured: false,
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "🦷",
    title: "Pain-Free Experience",
    desc: "Advanced sedation options and gentle techniques for a comfortable, anxiety-free visit.",
  },
  {
    icon: "📱",
    title: "Digital & Modern",
    desc: "Paperless check-ins, digital X-rays, 3D scanning, and online appointment booking.",
  },
  {
    icon: "💰",
    title: "Transparent Pricing",
    desc: "No hidden fees. We provide full cost estimates before any procedure begins.",
  },
  {
    icon: "🌟",
    title: "Award-Winning Care",
    desc: "Named #1 Dental Practice by City Health Magazine three years in a row.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Friendly",
    desc: "A warm, welcoming environment for patients of all ages — from toddlers to seniors.",
  },
  {
    icon: "⚡",
    title: "Same-Day Availability",
    desc: "Urgent dental needs in Makati? We offer same-day emergency slots Monday through Saturday at our Legazpi Village clinic.",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Book Online",
    desc: "Choose your preferred doctor, service, and time slot through our easy online booking system.",
  },
  {
    num: "02",
    title: "Free Consultation",
    desc: "Meet your dentist, discuss your dental goals, and receive a personalised treatment plan.",
  },
  {
    num: "03",
    title: "Get Treated",
    desc: "Receive comfortable, state-of-the-art dental care with our expert team.",
  },
  {
    num: "04",
    title: "Love Your Smile",
    desc: "Walk out confident. Our aftercare support ensures your smile stays beautiful.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Amanda Rodriguez",
    role: "Teeth Whitening Patient",
    img: "https://i.pravatar.cc/80?img=47",
    text: '"Absolutely love my new smile! The whitening results exceeded my expectations. The team was so kind and made me feel completely at ease. I\'ll never go anywhere else."',
  },
  {
    name: "Mark Thompson",
    role: "Implant Patient",
    img: "https://i.pravatar.cc/80?img=15",
    text: '"Dr. Sharma and her team are miracle workers. After years of embarrassment, my implants look and feel exactly like real teeth. Virtually pain-free."',
  },
  {
    name: "Lisa Chen",
    role: "Orthodontics Patient",
    img: "https://i.pravatar.cc/80?img=38",
    text: '"Dr. Okonkwo is fantastic with kids! My daughter was terrified of braces, but he made the whole experience fun. 18 months later and her smile is stunning. Worth every penny."',
  },
  {
    name: "David Park",
    role: "General Dentistry Patient",
    img: "https://i.pravatar.cc/80?img=33",
    text: '"Best dental office I\'ve ever visited. The online booking is so easy, the wait times are short, and Dr. Mitchell actually listens to my concerns. Highly recommend to everyone!"',
  },
];

export const FAQS = [
  {
    q: "Do you accept dental insurance in Makati?",
    a: "Yes! We accept most major HMO plans and PhilHealth, as well as international dental insurance. Contact us to verify your specific coverage before your visit to our Makati clinic.",
  },
  {
    q: "Where is Smiling Dental located in Makati?",
    a: "We are located at 345 Sen. Gil Puyat Avenue, Legazpi Village, Makati City, Metro Manila. We are near Ayala MRT Station and easily accessible from BGC, Rockwell, and Pasay.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "We recommend a check-up and professional cleaning every 6 months. Some patients with gum disease may need more frequent visits — your dentist will advise you during your first consultation.",
  },
  {
    q: "Is teeth whitening safe in the Philippines?",
    a: "Absolutely. Our professional whitening systems use clinically proven and FDA-approved agents, supervised by our licensed dental team. Far safer and more effective than over-the-counter kits.",
  },
  {
    q: "What should I do in a dental emergency in Makati?",
    a: "Call our emergency line at (02) 8123-4567 immediately. We offer same-day emergency slots Monday through Saturday, and our phone is monitored after hours for urgent situations.",
  },
  {
    q: "Do you offer payment plans or installment for dental procedures?",
    a: "Yes. We offer in-house installment plans and work with BillEase, GCash, Maya, and major credit cards. We also accept HMO cards from Maxicare, Intellicare, MediCard, and others.",
  },
];

export const SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
      "@id": `${CLINIC_INFO.url}#local-business`,
      name: CLINIC_INFO.name,
      legalName: CLINIC_INFO.legalName,
      description: CLINIC_INFO.description,
      url: CLINIC_INFO.url,
      telephone: CLINIC_INFO.phone,
      email: CLINIC_INFO.email,
      priceRange: "₱₱",
      currenciesAccepted: "PHP",
      paymentAccepted: "Cash, Credit Card, HMO / PhilHealth, GCash, Maya",
      foundingDate: "2012",
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.street,
        addressLocality: CLINIC_INFO.city,
        addressRegion: CLINIC_INFO.region,
        postalCode: CLINIC_INFO.postal,
        addressCountry: CLINIC_INFO.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: CLINIC_INFO.lat,
        longitude: CLINIC_INFO.lng,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "09:00",
          closes: "15:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${CLINIC_INFO.url}#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};
