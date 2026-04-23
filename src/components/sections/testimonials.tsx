import { testimonials } from "@/lib/types/testimonial";
import Image from "next/image";
import { WorldMap } from "@/components/ui/world-map";

export default function Testimonials() {
  return (
    <section className="bg-white px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header with Map Background */}
        <div className="relative mb-14 overflow-hidden rounded-lg bg-white p-6 md:mb-16 md:p-8">
          <div className="relative z-10 grid items-center gap-10 md:grid-cols-2 md:gap-12">
            {/* Left: World Map */}
            <div className="relative flex h-72 items-center justify-center md:h-96">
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
              <div className="absolute top-16 left-20 z-10 md:top-14 md:left-24">
                <Image
                  src={testimonials[0]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="h-8 w-8 rounded-full border-4 border-white shadow-lg md:h-10 md:w-10"
                />
              </div>
              <div className="absolute top-24 right-12 z-10 md:top-20 md:right-20">
                <Image
                  src={testimonials[1]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="h-8 w-8 rounded-full border-4 border-white shadow-lg md:h-10 md:w-10"
                />
              </div>
              <div className="absolute right-48 bottom-40 z-10">
                <Image
                  src={testimonials[2]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="h-8 w-8 rounded-full border-4 border-white shadow-lg md:h-10 md:w-10"
                />
              </div>
              <div className="absolute bottom-20 left-16 z-10">
                <Image
                  src={testimonials[3]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="h-8 w-8 rounded-full border-4 border-white shadow-lg md:h-10 md:w-10"
                />
              </div>
              <div className="absolute right-12 bottom-24 z-10 md:bottom-12">
                <Image
                  src={testimonials[4]?.avatar || "/avatar.svg"}
                  alt="Client"
                  width={40}
                  height={40}
                  className="h-8 w-8 rounded-full border-4 border-white shadow-lg md:h-10 md:w-10"
                />
              </div>
            </div>

            {/* Right: Title and Stats */}
            <div>
              <h2 className="font-crimson mb-4 text-4xl leading-tight font-normal text-black md:mb-6 md:text-6xl">
                Success stories from our client worldwide
              </h2>
              <p className="font-dm mb-8 text-lg leading-relaxed text-[#2E363B] md:mb-10 md:text-xl">
                We are professional experts that prioritize customer&apos;s satisfaction
                always.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-8 md:gap-12">
                <div>
                  <p className="font-crimson text-4xl font-normal text-black md:text-6xl">
                    10+
                  </p>
                  <p className="font-dm mt-2 text-lg font-normal text-[#2E363B] md:text-xl">
                    Years of experience
                  </p>
                </div>
                <div>
                  <p className="font-crimson text-4xl font-normal text-black md:text-6xl">
                    2k+
                  </p>
                  <p className="font-dm mt-2 text-lg font-normal text-[#2E363B] md:text-xl">
                    Successful projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white">
              {/* Company Name */}
              <p className="font-crimson mb-4 text-center text-xl font-bold text-[#0239FE] md:mb-6 md:text-3xl">
                {t.company}
              </p>
              {/* Quote */}
              <p className="font-dm mb-4 text-center text-base leading-relaxed font-normal text-[#2E363B] md:mb-6 md:text-lg">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Client Info */}
              <div className="flex items-center justify-center gap-2 pt-4 md:pt-6">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full shadow-xl md:h-13 md:w-13"
                  width={50}
                  height={50}
                />
                <div>
                  <p className="font-dm text-sm font-medium text-black md:text-lg">
                    {t.name}
                  </p>
                  <p className="font-dm text-sm font-normal text-gray-500 md:text-sm">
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
