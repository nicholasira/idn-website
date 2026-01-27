import { testimonials } from "@/lib/types/testimonial";
import Image from "next/image";
import { WorldMap } from "@/components/ui/world-map";

export default function Testimonials() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header with Map Background */}
        <div className="mb-14 md:mb-16 rounded-lg bg-white p-6 md:p-8 relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
            {/* Left: World Map */}
            <div className="relative h-72 md:h-96 flex items-center justify-center">
              <WorldMap
                dots={[
                  {
                    start: { lat: 40.7128, lng: -74.006 }, // New York
                    end: { lat: 51.5074, lng: -0.1278 }, // London
                  },
                  {
                    start: { lat: 51.5074, lng: -0.1278 }, // London
                    end: { lat: 35.6762, lng: 139.6503 }, // Tokyo
                  },
                  {
                    start: { lat: 35.6762, lng: 139.6503 }, // Tokyo
                    end: { lat: -33.8688, lng: 151.2093 }, // Sydney
                  },
                  {
                    start: { lat: -33.8688, lng: 151.2093 }, // Sydney
                    end: { lat: 28.6139, lng: 77.209 }, // New Delhi
                  },
                  {
                    start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                    end: { lat: 40.7128, lng: -74.006 }, // New York
                  },
                ]}
                lineColor="#0ea5e9"
              />
              {/* Avatar overlays positioned on map */}
              <div className="absolute top-16 md:top-14 left-20 md:left-24 z-10">
                <Image
                  src={testimonials[0]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-white shadow-lg"
                />
              </div>
              <div className="absolute top-24 md:top-20 right-12 md:right-20 z-10">
                <Image
                  src={testimonials[1]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-white shadow-lg"
                />
              </div>
              <div className="absolute bottom-40 right-48 z-10">
                <Image
                  src={testimonials[2]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-white shadow-lg"
                />
              </div>
              <div className="absolute bottom-20 left-16 z-10">
                <Image
                  src={testimonials[3]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-white shadow-lg"
                />
              </div>
              <div className="absolute bottom-24 md:bottom-12 right-12 z-10">
                <Image
                  src={testimonials[4]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-white shadow-lg"
                />
              </div>
            </div>

            {/* Right: Title and Stats */}
            <div>
              <h2 className="text-4xl md:text-6xl font-normal text-black mb-4 md:mb-6 leading-tight font-crimson">
                Success stories from our client worldwide
              </h2>
              <p className="text-[#2E363B] mb-8 md:mb-10 text-lg md:text-xl leading-relaxed font-dm">
                We are professional experts that prioritize customer&apos;s
                satisfaction always.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-8 md:gap-12">
                <div>
                  <p className="text-4xl md:text-6xl font-normal text-black font-crimson">
                    10+
                  </p>
                  <p className="text-[#2E363B] font-normal text-lg md:text-xl mt-2 font-dm">
                    Years of experience
                  </p>
                </div>
                <div>
                  <p className="text-4xl md:text-6xl font-normal text-black font-crimson">
                    2k+
                  </p>
                  <p className="text-[#2E363B] font-normal text-lg md:text-xl mt-2 font-dm">
                    Successful projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white">
              {/* Company Name */}
              <p className="font-bold text-blue-600 mb-4 md:mb-6 text-xl md:text-3xl font-crimson">
                {t.company}
              </p>
              {/* Quote */}
              <p className="text-[#2E363B] text-justify mb-4 md:mb-6 font-normal leading-relaxed text-base md:text-lg font-dm">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-2 pt-4 md:pt-6">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 md:h-13 w-11 md:w-13 rounded-full shadow-xl"
                  width={50}
                  height={50}
                />
                <div>
                  <p className="font-medium text-gray-900 text-sm md:text-lg font-dm">
                    {t.name}
                  </p>
                  <p className="font-normal text-sm md:text-sm text-gray-500 font-dm">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
