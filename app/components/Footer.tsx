"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Story", href: "/about#our-story" },
  { label: "Our Team", href: "/about#our-team" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Accreditations", href: "/about#accreditations" },
  { label: "Our Experience", href: "/about/experience" },
  { label: "FAQ", href: "/faqs" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://au.linkedin.com/company/t-s-traffic-control",
    icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/TS-Traffic/100090085386224/",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ts.traffic/",
    icon: FaInstagram,
  },
];

const accreditations = [
  { src: "/footer1.png", alt: "Local Government Procurement" },
  { src: "/footer2.png", alt: "Transport for NSW" },
  { src: "/AshburtonV1(ISO-45001)Transparent-A.png", alt: "ISO 45001 Safety certified" },
  { src: "/certified2.jpeg", alt: "ISO 9001 Quality certified" },
  { src: "/certified3.jpeg", alt: "ISO 14001 Environmental certified" },
];

const Footer = () => {
  return (
    <footer
      className="relative w-full overflow-hidden text-white"
      style={{ backgroundColor: "#0f1120" }}
    >
      {/* Blueprint grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#4a9eff 1px, transparent 1px), linear-gradient(90deg, #4a9eff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* Soft blue glow */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-btn/20 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* ─── CTA band ─── */}
        <div className="py-14 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 border-b border-white/10">
          <div>
            <p className="text-btn text-xs font-semibold tracking-[0.25em] uppercase mb-3">
              A Safe Way Home
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Ready to get your project <span className="text-btn">moving?</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 bg-btn hover:bg-btn/90 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-btn/30"
            >
              Request a Quote
              <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+611300008782"
              className="inline-flex items-center justify-center gap-3 border border-white/20 hover:border-white/60 hover:bg-white/5 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
            >
              <FaPhoneAlt className="text-sm" />
              1300 008 782
            </a>
          </div>
        </div>

        {/* ─── Main grid ─── */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand + Acknowledgement */}
          <div className="lg:col-span-5 space-y-6">
            <Image
              src="/ts-logo-white.png"
              alt="T&S Traffic Control Logo"
              width={160}
              height={100}
              className="object-contain -ml-3"
            />
            <div className="border-l-2 border-btn/60 pl-5">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-2">
                Acknowledgement of Country
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                We acknowledge Aboriginal Traditional Owners of Country
                throughout the Darug of the Eora Nation. We honour and respect
                all Elders past, present, and emerging and respectfully
                acknowledge all Aboriginal and Torres Strait Islander people. We
                are committed to safe and inclusive workplaces, policies, and
                services for people of all communities and their families.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-5">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm text-white/80 hover:text-white transition-colors duration-300"
                  >
                    <span className="w-0 h-px bg-btn group-hover:w-3 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="tel:+611300008782"
                  className="group flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 group-hover:bg-btn group-hover:border-btn flex items-center justify-center transition-all duration-300">
                    <FaPhoneAlt className="text-xs" />
                  </span>
                  +61 1300 008 782
                </a>
              </li>
              <li>
                <a
                  href="mailto:Operations@tstc.com.au"
                  className="group flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 group-hover:bg-btn group-hover:border-btn flex items-center justify-center transition-all duration-300">
                    <FaEnvelope className="text-xs" />
                  </span>
                  Operations@tstc.com.au
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <span className="w-9 h-9 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-xs" />
                </span>
                <span className="pt-2 leading-relaxed">
                  1/94 Bryant Street,
                  <br />
                  Padstow NSW 2211
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ─── Accreditations ─── */}
        <div className="pb-14">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 whitespace-nowrap">
              Accredited &amp; ISO Certified
            </h3>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {accreditations.map((item) => (
              <div
                key={item.src}
                className="bg-white rounded-xl h-24 px-5 flex items-center justify-center shadow-lg shadow-black/20 hover:-translate-y-1 transition-transform duration-300"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="max-h-16 w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ─── Bottom bar ─── */}
        <div className="py-6 border-t border-white/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} T&amp;S Traffic Control. All rights
            reserved.
          </p>
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-btn hover:border-btn flex items-center justify-center text-white/80 hover:text-white transition-all duration-300"
              >
                <social.icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
