import Link from "next/link";
import { FaBriefcase } from "react-icons/fa";

export default function CareerCTA() {
  return (
    <section className="py-20 md:py-16 px-5 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Headline + CTA */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-20">
          {/* Left Side - Title */}
          <div className="animate-element">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight text-black">
              Looking for a role at <span className="text-btn">T&S?</span>
            </h2>
          </div>

          {/* Right Side - CTA */}
          <div className="animate-element shrink-0">
            <Link
              href="/career"
              className="inline-flex items-center justify-center bg-btn hover:bg-btn/90 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <FaBriefcase className="mr-3 text-xl" />
              View Career Opportunities
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
