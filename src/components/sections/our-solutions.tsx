import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import { solutions } from "@/lib/types/solutions";

export default function OurSolutions() {
  return (
    <section className="max-w-7xl mx-auto py-8 md:py-12 px-4 md:px-6">
      <h2 className="mx-auto w-fit text-center font-semibold text-lg md:text-xl text-[#222] mb-6 md:mb-8 rounded-lg bg-[#F0F8FE] px-4 md:px-6 py-1.5 md:py-2 tracking-wide uppercase shadow-sm font-crimson">
        Our Solutions
      </h2>
      <p className="max-w-7xl mx-auto text-center text-4xl md:text-6xl font-semibold text-black mb-12 leading-snug font-crimson">
        We&apos;ve Engineered path to{" "}
        <span className="text-gray-400">
          Reliable Energy, Robust Networks, and Intelligent Digital Innovation.
        </span>
      </p>

      <div className="grid md:grid-cols-2 gap-8 md:gap-10 place-items-center">
        {/* Accordion Section */}
        <Accordion type="single" collapsible className="w-full">
          {solutions.map((solution) => (
            <AccordionItem
              key={solution.id}
              value={solution.id}
              className="border-0 mb-3 md:mb-4 font-crimson"
            >
              <AccordionTrigger className="bg-[#F0F8FE] hover:bg-[#E0F2FE] px-4 md:px-6 py-2 md:py-4 rounded-lg text-lg md:text-2xl font-semibold text-black">
                {solution.title}
              </AccordionTrigger>

              <AccordionContent className="px-4 md:px-6 py-2 md:py-4 text-sm md:text-lg text-gray-600 font-dm">
                {solution.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Image Section */}
        <Image
          src="/our-solutions.svg"
          alt="Solutions"
          width={500}
          height={400}
          className="w-full h-auto rounded-lg"
        />
      </div>
    </section>
  );
}
