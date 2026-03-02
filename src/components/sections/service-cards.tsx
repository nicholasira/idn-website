import React from "react";

interface ServiceOffering {
  icon: React.ReactNode;
  title: string;
  description: string;
  keyOfferings: string[];
  isHighlighted?: boolean;
}

const serviceOfferings: ServiceOffering[] = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 10V3L4 14h7v7l9-11h-7z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Alternative Power",
    description:
      "We design and install renewable energy solutions for homes, offices, and enterprise environments. Our services include solar system installation, battery storage, inverter installation, and term maintenance ensuring stable & clean energy supply.",
    keyOfferings: [
      "Solar system design and installation",
      "Inverters and battery setup",
      "Power backup and grid-tied setup",
      "Maintenance and performance optimization",
    ],
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 10V6M12 14v4M10 12H6M14 12h4M8 8l3 3M16 8l-3 3M8 16l3-3M16 16l-3-3"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Networking",
    description:
      "We set up robust, secure, and scalable networks that handle all forms of communication. We provide structured cabling and communication networks for buildings and estates including campuses and branches. We provide design and implementation of local, WAN and enterprise network.",
    keyOfferings: [
      "Structured cabling and termination",
      "Local area network (LAN) deployment",
      "Fibre and enterprise network setup",
      "WiFi deployment & monitoring installations",
    ],
    isHighlighted: true,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="3"
          width="7"
          height="7"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="14"
          y="3"
          width="7"
          height="7"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="3"
          y="14"
          width="7"
          height="7"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="14"
          y="14"
          width="7"
          height="7"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Software & Digital Solutions",
    description:
      "We develop modern web and mobile applications tailored to your business needs, helping you create efficient workflows, digital touchpoints, and scalable systems to support growth.",
    keyOfferings: [
      "Custom web platforms",
      "Mobile applications",
      "Internal tools and dashboards",
      "System integrations",
    ],
  },
];

export default function ServiceCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4 py-12">
      {serviceOfferings.map((service, index) => (
        <div
          key={index}
          className={`rounded-2xl p-6 shadow-sm border-b-2 border-[#2563eb] ${
            service.isHighlighted
              ? "bg-[#0239FE] text-white"
              : "bg-[#F0F8FE] text-[#000000]"
          }`}
        >
          <div
            className={`mb-4 ${service.isHighlighted ? "text-white" : "text-[#0239FE]"}`}
          >
            {service.icon}
          </div>

          <h3 className="text-lg lg:text-2xl font-bold font-crimson mb-3">
            {service.title}
          </h3>

          <p
            className={`mb-4 text-xs lg:text-base font-dm ${service.isHighlighted ? "text-white/90" : "text-[#22292E]"}`}
          >
            {service.description}
          </p>

          <div>
            <h4 className="font-semibold mb-2 text-base lg:text-xl font-crimson">
              Key Offerings
            </h4>
            <ul
              className={`space-y-1 text-sm ${service.isHighlighted ? "text-white/90" : "text-[#22292E]"}`}
            >
              {service.keyOfferings.map((offering, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span className="font-dm font-normal text-xs lg:text-base">{offering}</span>
                </li>
              ))}
            </ul>
          </div>

          {!service.isHighlighted && (
            <button className="mt-4 text-[#0239FE] font-semibold text-base lg:text-xl hover:underline flex items-center font-dm">
              Shop TapSun
              <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
