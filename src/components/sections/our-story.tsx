import Link from "next/link";
import Image from "next/image";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function OurStory() {
  return (
    <section className="py-18 md:py-24 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-3 md:gap-4 mb-12">
        {/* Left Side - Breadcrumb (30%) */}
        <div className="lg:col-span-3 flex items-center justify-start">
          <Breadcrumb>
            <BreadcrumbList className="text-lg md:text-xl">
              <BreadcrumbItem>
                <BreadcrumbLink
                  asChild
                  className="text-lg md:text-xl text-gray-500 hover:text-gray-700 font-dm"
                >
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-gray-400" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-lg md:text-xlfont-bold text-black font-dm">
                  About Us
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Right Side - Our Story Content (70%) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-black font-crimson">
            Our Story.
          </h2>
          <p className="text-lg md:text-2xl font-normal text-[#2E363B] leading-relaxed font-dm">
            Interdigital Data Networks (IDN) was founded to solve a common
            challenge faced by modern businesses, unreliable power, fragmented
            connectivity, and inefficient digital systems. We exist to build
            infrastructure that works seamlessly, intelligently, and at scale.
            <p className="text-lg md:text-2xl font-normal text-[#2E363B] leading-relaxed font-dm">
              By combining alternative power solutions, enterprise networking,
              and custom digital systems, IDN delivers a unified approach to
              business infrastructure.
            </p>
          </p>
          <p className="text-lg md:text-2xl font-normal text-[#2E363B] leading-relaxed font-dm">
            Our solutions are designed to reduce complexity, improve efficiency,
            and ensure organizations operate with stability and confidence.{" "}
          </p>
          <p className="text-lg md:text-2xl font-normal text-[#2E363B] leading-relaxed font-dm">
            Driven by technical expertise and a commitment to long-term
            performance, IDN partners with forward thinking businesses to deploy
            reliable systems that support growth today and enable innovation for
            tomorrow.
          </p>
        </div>
      </div>

      {/* Bottom - Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-collaboration.png"
            alt="Team collaboration"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-meetings.png"
            alt="Professional meeting"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-collaboration.png"
            alt="Office workspace"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-meetings.png"
            alt="Team discussion"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-collaboration.png"
            alt="Consultation meeting"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden">
          <Image
            src="/team-meetings.png"
            alt="Professional workspace"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
