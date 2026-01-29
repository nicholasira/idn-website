import Image from "next/image";

export function OurVision() {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Side - Image */}
        <div className="relative h-96 md:h-112.5 lg:h-137.5 overflow-hidden rounded-lg order-2 lg:order-1">
          <Image
            src="/working-professional.png"
            alt="Professional at work"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Side - Vision Content */}
        <div className="flex flex-col order-1 lg:order-2">
          {/* Header - Top Right */}
          <div className="mb-8">
            <h2 className="text-3xl md:text-6xl font-semibold text-black font-crimson">
              Our Vision.
            </h2>
          </div>

          {/* Vision Statements and Metrics Container */}
          <div className="space-y-6">
            {/* Vision Statements */}
            <div className="space-y-4">
              <p className="font-normal text-xl md:text-2xl text-[#2E363B] leading-relaxed font-dm">
                To become a leading force in powering and connecting modern
                enterprises through smart, sustainable, and digitally driven
                infrastructure.
              </p>

              <p className="font-normal text-xl md:text-2xl text-[#2E363B] leading-relaxed font-dm">
                We envision a future where businesses operate without disruption
                where power is stable, connectivity is seamless, and technology
                works quietly in the background to drive productivity and
                growth.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="font-semibold text-3xl md:text-5xl text-[#0239FE] mb-2 font-crimson">
                  1k+
                </div>
                <div className="font-normal text-xl md:text-2xl text-[#2E363B] font-dm">
                  Products Sold
                </div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-3xl md:text-5xl text-[#0239FE] mb-2 font-crimson">
                  $2M+
                </div>
                <div className="font-normal text-xl md:text-2xl text-[#2E363B] font-dm">
                  NPS Score
                </div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-3xl md:text-5xl text-[#0239FE] mb-2 font-crimson">
                  99%
                </div>
                <div className="font-normal text-xl md:text-2xl text-[#2E363B] font-dm">
                  Customers Satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
