import Image from "next/image";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { leaders } from "@/lib/types/leaders";

export default function LeadersPage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-18 lg:py-28">
        <h1 className="text-4xl lg:text-6xl font-semibold text-black font-crimson mb-6 lg:mb-8">
          The Leadership Behind IDN
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-2 lg:gap-3.5">
          <div className="lg:col-span-8 space-y-3 order-2 lg:order-1 text-justify">
            <p className="text-lg lg:text-2xl font-normal text-gray-700 font-dm">
              Meet the team shaping IDN&apos;s vision, a group of experienced
              leaders committed to building reliable infrastructure that modern
              businesses depend on every day. With deep expertise across power
              systems, enterprise networking, and digital solutions, they guide
              the strategy and execution behind everything we deliver.
            </p>
            <p className="text-lg lg:text-2xl font-normal text-gray-700 font-dm">
              Our leaders are focused on driving meaningful digital
              transformation by designing systems that improve efficiency,
              reduce downtime, and enable smarter ways of working. Beyond
              technology, they are passionate about empowering businesses to
              grow with confidence by providing stable, scalable, and
              future-ready solutions that support long-term success.
            </p>
          </div>
          <div className="lg:col-span-2 flex items-center justify-start lg:justify-end order-1 lg:order-2">
            <Breadcrumb>
              <BreadcrumbList className="text-lg lg:text-xl">
                <BreadcrumbItem>
                  <BreadcrumbLink
                    asChild
                    className="text-lg lg:text-xl text-gray-500 active:text-gray-700 font-dm"
                  >
                    <Link href="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-gray-400" />
                <BreadcrumbItem>
                  <BreadcrumbPage
                    className="text-lg lg:text-xl font-normal
                   text-black font-dm"
                  >
                    Leaders
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 md:pb-20">
        <div className="grid gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((leader) => (
            <article
              key={leader.name}
              className="rounded-2xl bg-white shadow-sm border-b-2 border-[#2563eb] overflow-hidden"
            >
              <div className="relative w-full h-48 lg:h-94 bg-[#F0F8FE]">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  width={410}
                  height={256}
                  className="h-full object-cover"
                />
              </div>
              <div className="bg-white p-4 pb-5">
                <h3 className="text-lg lg:text-xl font-semibold text-[#1D4ED8] font-crimson">
                  {leader.name}
                </h3>
                <p className="text-sm lg:text-base text-[#1D4ED8] font-dm">
                  {leader.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
