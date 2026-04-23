import React from "react";
import ServiceCards from "@/components/sections/service-cards";
import ServiceAreas from "@/components/sections/service-areas";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 py-18 lg:py-28 pb-8 text-center">
        <h1 className="text-5xl md:text-7xl font-semibold mb-6 font-crimson">
          <span className="bg-[#0239FE] text-white px-3 py-1n">Our Core</span>
          <span className="text-[#000000]"> Infrastructure Services</span>
        </h1>
        <p className="text-[#22292E] max-w-6xl mx-auto text-lg lg:text-2xl font-dm">
          We provide end-to-end solutions that form the backbone of modern
          operations. Our services are built to work seamlessly together or
          independently depending on your business needs.
        </p>
      </section>

      {/* Service Cards */}
      <ServiceCards />

      {/* Service Areas */}
      <ServiceAreas />
    </main>
  );
}
