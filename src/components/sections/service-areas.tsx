import React from "react";

const serviceAreas = [
  "Institute of Human Virology (IHVN), Nigeria;",
  "US Embassy General (CDC), Abuja;",
  "International Centre for Aids prevention (ICAP)",
  "Smile Train Nigeria (Cleft and Palate)",
  "TippyToes Preschool Abuja",
  "Cokan Nigeria Company, Falomo, Lagos;",
  "Colonnades Hotels and Resorts, Ikoyi, Lagos;",
  "Telco Consulting Ltd., Lagos;",
  "Skypower Ltd., Lagos;",
  "Transfiguration Ltd., Lagos;",
  "Grant Properties Ltd., Lagos;",
  "Central Assets Ltd., Lagos;",
  "Vantine Ltd., Lagos;",
  "Adejipe Hotels, Port-Harcourt;",
];

export default function ServiceAreas() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
      <h2 className="text-[#000000] text-2xl lg:text-5xl font-normal mb-8 font-crimson">
        Service Areas Covered
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 lg:gap-x-8 gap-y-1 lg:gap-y-3">
        {serviceAreas.map((area, index) => (
          <div key={index} className="flex items-start">
            <span className="text-[#0239FE] mr-2">•</span>
            <span className="font-normal text-[#22292E] text-base lg:text-xl font-dm">
              {area}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
