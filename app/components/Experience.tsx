import Link from "next/link";

// Outline icon paths (Heroicons v1 style, 24x24 viewBox)
const ICONS = {
  personalised: [
    "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
  ],
  compliance: [
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  ],
  certification: [
    "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  ],
  fleet: [
    "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z",
    "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
  ],
  clock: ["M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"],
  delivery: [
    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  ],
};

const features: {
  title: string;
  description: string;
  icon: keyof typeof ICONS;
}[] = [
  {
    title: "Personalised Systems",
    description:
      "Every site is different. We build traffic management systems around your project's scope, location and schedule, so you get a solution that fits rather than a one-size-fits-all plan.",
    icon: "personalised",
  },
  {
    title: "100% Compliance Record",
    description:
      "Our plans, people and equipment meet Australian Standards and TfNSW requirements on every job, giving you full confidence when it comes to approvals, audits and site inspections.",
    icon: "compliance",
  },
  {
    title: "Indigenous Certification",
    description:
      "As an Indigenous certified business, we are proud to support Indigenous procurement goals and deliver social value alongside safe, reliable traffic management.",
    icon: "certification",
  },
  {
    title: "Cutting Edge Fleet & Equipment",
    description:
      "Modern vehicles and equipment fitted with the latest safety technology ensure your project meets all compliance requirements while maintaining the highest standards of efficiency.",
    icon: "fleet",
  },
  {
    title: "Round-The-Clock Availability",
    description:
      "We operate 24/7, providing you with the assurance that we're here whenever you need us. This commitment to flexibility ensures your project is always on track.",
    icon: "clock",
  },
  {
    title: "Full Project Delivery",
    description:
      "From traffic plans and permit applications through to controllers on site, we manage every stage of your project's traffic management under one roof.",
    icon: "delivery",
  },
];

export default function Experience() {
  return (
    <section className="py-20 md:py-32 px-5 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Very Big Title */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight text-black mb-16 md:mb-20 animate-element">
          Why Choose <span className="text-btn">T&S</span>
          <br className="md:hidden" /> Traffic Control
        </h2>

        {/* Feature Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="space-y-4 animate-element">
              {/* Icon with Dotted Square Background */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-2 border-dashed border-btn/30 rounded-lg"></div>
                <div className="absolute inset-0 flex items-center justify-center text-btn">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {ICONS[feature.icon].map((d) => (
                      <path
                        key={d}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={d}
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-pink">
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className="text-base leading-relaxed"
                style={{ color: "#8E8E95" }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Us Button */}
        <div className="mt-14 md:mt-16 animate-element">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-btn text-white rounded-full hover:bg-btn/90 transition-all font-medium text-base"
          >
            Get a Personalised Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
