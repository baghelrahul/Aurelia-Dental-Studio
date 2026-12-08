export const site = {
  name: "Aurelia Dental Studio",
  tagline: "Modern Luxury Dental Care",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://aureliadental.com",
  description:
    "Luxury preventive, cosmetic, and restorative dentistry in Manhattan. Built on clinical hygiene, 3D precision, and calm patient hospitality.",
  phone: "+1-212-555-0194",
  phoneDisplay: "(212) 555-0194",
  emergencyPhone: "+1-212-555-0199",
  emergencyPhoneDisplay: "(212) 555-0199",
  email: "care@aureliadental.com",
  address: {
    street: "420 Madison Ave, Suite 800",
    city: "New York",
    region: "NY",
    postalCode: "10017",
    country: "US",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about-us/" },
    { label: "Services", href: "/dental-services/" },
    { label: "Dental Implants", href: "/dental-implants/" },
    { label: "Our Doctors", href: "/our-doctors/" },
    { label: "Contact", href: "/contact-appointment/" },
  ],
} as const;
