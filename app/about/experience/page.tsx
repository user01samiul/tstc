"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaCheck, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import AnimatedSection from "../../components/AnimatedSection";

type Project = {
  name: string;
  location: string;
  category: string;
  client?: string;
  description: string;
  services: string[];
  photos: { src: string; alt: string }[];
};

const EXP = "/montage/4. Career/Our Experience";
const CASTLE_HILL = "/new_photos_May_2026/new/Castle Hill QMC";

const projects: Project[] = [
  {
    name: "Castle Hill Night Works",
    location: "Castle Hill, NSW",
    category: "Construction",
    client: "QMC Group",
    description:
      "Night-time lane closures to keep works on track with minimal disruption to local traffic. Our crew set up tapers, a reduced speed zone and an arrow board vehicle, with accredited traffic controllers guiding motorists safely through the work zone.",
    services: [
      "Night works",
      "Lane closures",
      "Arrow board vehicle",
      "Accredited TCs",
    ],
    photos: [
      { src: `${CASTLE_HILL}/T&S_Edited_4730.webp`, alt: "Castle Hill night lane closure" },
      { src: `${CASTLE_HILL}/T&S_Edited_4622.webp`, alt: "Arrow board vehicle in Castle Hill" },
      { src: `${CASTLE_HILL}/T&S_Edited_4669.webp`, alt: "Traffic control at Castle Hill" },
      { src: `${CASTLE_HILL}/T&S_Edited_4688.webp`, alt: "Castle Hill work zone set-up" },
    ],
  },
  {
    name: "Canterbury Road Crane Operations",
    location: "Canterbury Rd, Sydney",
    category: "Crane & Heavy Lift",
    description:
      "Overnight traffic management for mobile crane lifts on a busy arterial road. We planned and delivered lane closures, cone tapers and variable message signage so the crane could operate safely while traffic kept flowing.",
    services: ["Crane lift TM", "Night works", "Lane closures", "VMS boards"],
    photos: [
      { src: `${EXP}/Cantebury Rd - Crane.png`, alt: "Mobile crane on Canterbury Rd at night" },
      { src: `${EXP}/Cantebury Rd - Crane 2.png`, alt: "Canterbury Rd crane set-up" },
      { src: `${EXP}/Cantebury Rd - Crane 3.png`, alt: "Canterbury Rd crane operations" },
    ],
  },
  {
    name: "Cronulla Crane Lift",
    location: "Cronulla, NSW",
    category: "Crane & Heavy Lift",
    description:
      "A full road closure and signposted detour for a large mobile crane lift beside an active building site, with pedestrian management in place to keep the public clear of the lift zone.",
    services: ["Road closure", "Detour route", "Pedestrian management"],
    photos: [{ src: `${EXP}/Crane - Cronulla.png`, alt: "Crane lift in Cronulla" }],
  },
  {
    name: "Warwick Farm 5G Telecom Install",
    location: "Warwick Farm, NSW",
    category: "Telecommunications",
    description:
      "Lane closure and stop/slow traffic control on a multi-lane road while a crane lifted new 5G telecommunications equipment into place.",
    services: ["Lane closure", "Stop/slow control", "Crane lift TM"],
    photos: [
      { src: `${EXP}/Warwick Farm - 5G Telecom.png`, alt: "5G telecom installation at Warwick Farm" },
    ],
  },
  {
    name: "Brighton Asphalt Works",
    location: "Brighton, NSW",
    category: "Road & Civil",
    description:
      "Road closure and traffic control for asphalt resurfacing works, with controllers managing local access and keeping road users and crews separated throughout the pour.",
    services: ["Road closure", "Asphalt works", "Accredited TCs"],
    photos: [{ src: `${EXP}/Brighton Asphalt.png`, alt: "Brighton asphalt works road closure" }],
  },
  {
    name: "Stoney Creek Road Civil Works",
    location: "Shanes Park, NSW",
    category: "Road & Civil",
    client: "Daracon",
    description:
      "Long-running lane closure on Stoney Creek Road to support civil works, with extended cone tapers, chevron signage and vehicle-mounted protection for crews working beside live traffic.",
    services: ["Lane closures", "Extended tapers", "Civil works"],
    photos: [
      { src: "/projects/shanes-park/shanes-park-2.webp", alt: "Stoney Creek Rd lane closure" },
      { src: "/projects/shanes-park/shanes-park-1.webp", alt: "Stoney Creek Rd taper" },
      { src: "/projects/shanes-park/shanes-park-3.webp", alt: "Stoney Creek Rd vehicle taper" },
    ],
  },
];

const moreProjects = [
  "Olympic Hwy, Wallendbeen",
  "Mitchell Hwy, Wellington",
  "Princes Hwy, Nowra",
  "Great Western Hwy, Nepean",
  "M4 Motorway",
  "Heathcote Rd, Hammondville",
  "College St Development",
];

function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState(0);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
      {/* Photos */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {project.photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-[1.03] ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur text-gray-900 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
          {project.category}
        </span>
        {project.photos.length > 1 && (
          <span className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            {active + 1} / {project.photos.length}
          </span>
        )}
      </div>

      {/* Thumbnails */}
      {project.photos.length > 1 && (
        <div className="flex gap-2 px-6 pt-4">
          {project.photos.map((photo, i) => (
            <button
              key={photo.src}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${project.name}`}
              className={`relative h-14 w-20 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                i === active
                  ? "ring-2 ring-btn ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Text */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mb-3">
          <span className="inline-flex items-center gap-1.5 text-btn font-semibold">
            <FaMapMarkerAlt className="text-xs" />
            {project.location}
          </span>
          {project.client && (
            <span className="text-gray-500">
              Client: <span className="font-semibold text-gray-700">{project.client}</span>
            </span>
          )}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 font-anton uppercase leading-tight mb-3">
          {project.name}
        </h3>
        <p className="text-base leading-relaxed mb-6" style={{ color: "#8E8E95" }}>
          {project.description}
        </p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {project.services.map((service) => (
            <li
              key={service}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-100 rounded-full px-3 py-1.5"
            >
              <FaCheck className="text-btn text-[10px]" />
              {service}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const OurExperience = () => {
  const testimonials = [
    { name: "Jordan Commisso", company: "QMC Group" },
    { name: "Ash", company: "Axial Construction" },
    { name: "Firas", company: "Pavement Management Services" },
    { name: "Greg", company: "TQM" },
    { name: "Hovig", company: "Delaney Civil" },
    { name: "Vanessa", company: "CIP Projects" },
    { name: "Najee", company: "E.M.O Civil" },
    { name: "Jamieson Coote", company: "Earthbuilt" },
    { name: "Omar Harris", company: "Icon Build" },
    { name: "Adam", company: "AM2PM" },
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/montage/4. Career/Our Experience/Brighton Asphalt.png"
            alt="Our Experience"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center text-white space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-anton uppercase">
              PROVEN EXPERIENCE <br />
              <span className="text-btn">ACROSS NSW</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed">
              Delivering safe, compliant traffic management solutions across
              major infrastructure projects
            </p>
            <div className="pt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-btn hover:bg-btn/90 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105"
              >
                <FaPhoneAlt className="text-xl" />
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <AnimatedSection direction="left">
        <section className="py-20 md:py-24 px-5 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
              {/* Left: Content */}
              <div className="space-y-8 animate-element">
                <div>
                  <div className="w-16 h-1 bg-btn mb-6"></div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                    Experience You Can <br />
                    <span className="text-btn">Count On</span>
                  </h2>
                </div>

                {/* Image - Mobile Only */}
                <div className="relative animate-element lg:hidden">
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg">
                    <Image
                      src="/3.webp"
                      alt="T&S Traffic Control Experience"
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                  </div>
                </div>

                <div
                  className="space-y-6 text-lg leading-relaxed"
                  style={{ color: "#8E8E95" }}
                >
                  <p>
                    Since our establishment,{" "}
                    <strong className="text-gray-900">
                      T&S Traffic Control
                    </strong>{" "}
                    has delivered traffic management solutions across a diverse
                    range of projects throughout the Sydney metropolitan and
                    Greater NSW area.
                  </p>
                  <p>
                    Our expertise spans{" "}
                    <strong className="text-gray-900">
                      highway infrastructure, construction sites, crane
                      operations, telecommunications installations,
                    </strong>{" "}
                    and specialized works. From major motorway projects to
                    complex urban crane lifts, we bring proven capability and
                    professional execution to every job.
                  </p>
                  <p>
                    Our track record demonstrates our ability to manage{" "}
                    <strong className="text-gray-900">
                      high-risk environments, coordinate with multiple
                      stakeholders,
                    </strong>{" "}
                    and deliver compliant, efficient solutions that keep
                    projects moving forward safely.
                  </p>
                </div>
              </div>

              {/* Right: Image - Desktop Only */}
              <div className="relative animate-element hidden lg:block">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg">
                  <Image
                    src="/3.webp"
                    alt="T&S Traffic Control Experience"
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Featured Projects Section */}
      <section className="py-20 md:py-24 px-5 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-element">
            <div className="w-16 h-1 bg-btn mx-auto mb-6"></div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Featured <span className="text-btn">Projects</span>
            </h2>
            <p
              className="mt-6 text-lg max-w-3xl mx-auto leading-relaxed"
              style={{ color: "#8E8E95" }}
            >
              A closer look at some of the work our crews have delivered across
              Sydney and NSW.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>

          {/* More projects */}
          <div className="mt-16 bg-white rounded-2xl border border-gray-100 p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <h3 className="text-xl font-bold text-gray-900 font-anton uppercase shrink-0">
                More Projects <span className="text-btn">We&apos;ve Delivered</span>
              </h3>
              <ul className="flex flex-wrap gap-3">
                {moreProjects.map((name) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-full px-4 py-2"
                  >
                    <FaMapMarkerAlt className="text-btn text-xs" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <AnimatedSection direction="right">
        <section
          className="py-20 md:py-24 px-5 sm:px-6 lg:px-8"
          style={{ backgroundColor: "#151623" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-element">
              <div className="w-16 h-1 bg-btn mx-auto mb-6"></div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Trusted By <span className="text-btn">Industry Leaders</span>
              </h2>
              <p className="mt-6 text-lg max-w-3xl mx-auto leading-relaxed text-gray-400">
                Building strong partnerships with major contractors across NSW
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 animate-element">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="group bg-transparent rounded-2xl p-6 border-2 border-dashed border-white/30 hover:border-btn transition-all duration-300"
                >
                  <div className="relative z-10 text-center">
                    <h3 className="text-lg font-bold mb-2 text-white group-hover:text-btn transition-colors duration-300">
                      {testimonial.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection direction="left">
        <section className="py-20 md:py-24 px-5 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
              {/* Left: Image */}
              <div className="relative animate-element order-2 lg:order-1">
                <div className="relative w-full aspect-square overflow-hidden rounded-lg">
                  <Image
                    src="/DSC00850.JPG"
                    alt="Partner with T&S"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Right: Content */}
              <div className="space-y-8 animate-element order-1 lg:order-2">
                <div>
                  <div className="w-16 h-1 bg-btn mb-6"></div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                    Partner With An <br />
                    <span className="text-btn">Experienced Team</span>
                  </h2>
                </div>

                <div
                  className="space-y-6 text-lg leading-relaxed"
                  style={{ color: "#8E8E95" }}
                >
                  <p>
                    Our extensive experience across{" "}
                    <strong className="text-gray-900">
                      major NSW infrastructure projects
                    </strong>{" "}
                    demonstrates our capability to deliver safe, compliant, and
                    professional traffic management services.
                  </p>
                  <p>
                    From highway works to local road upgrades, construction
                    sites to special events, crane operations to
                    telecommunications -{" "}
                    <strong className="text-gray-900">
                      we bring proven expertise
                    </strong>{" "}
                    and a commitment to excellence on every project.
                  </p>
                  <p>
                    Contact T&S Traffic Control today to discuss your traffic
                    management requirements and benefit from our proven track
                    record.
                  </p>
                </div>

                <div className="pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 bg-btn hover:bg-btn/90 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105"
                  >
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default OurExperience;
