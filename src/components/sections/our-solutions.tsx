"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { solutions } from "@/lib/types/solutions";

export default function OurSolutions() {
  const [openItem, setOpenItem] = useState<string>(solutions[0].id);

  const currentImage =
    solutions.find(solution => solution.id === openItem)?.image || solutions[0].image;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <h2 className="font-crimson mx-auto mb-6 w-fit rounded-lg bg-[#F0F8FE] px-4 py-1.5 text-center text-lg font-semibold tracking-wide text-[#222] uppercase shadow-sm md:mb-8 md:px-6 md:py-2 md:text-xl">
        Our Solutions
      </h2>
      <p className="font-crimson mx-auto mb-12 max-w-7xl text-center text-4xl leading-snug font-semibold text-black md:text-6xl">
        We&apos;ve Engineered path to{" "}
        <span className="text-gray-400">
          Reliable Energy, Robust Networks, and Intelligent Digital Innovation.
        </span>
      </p>

      <div className="grid place-items-center gap-8 md:grid-cols-2 md:gap-10">
        {/* Accordion Section */}
        <Accordion
          type="single"
          collapsible
          className="w-full"
          value={openItem}
          onValueChange={value => setOpenItem(value)}
        >
          {solutions.map(solution => (
            <AccordionItem
              key={solution.id}
              value={solution.id}
              className="font-crimson mb-3 border-0 md:mb-4"
            >
              <AccordionTrigger className="rounded-lg bg-[#F0F8FE] px-4 py-2 text-lg font-semibold text-black active:bg-[#E0F2FE] md:px-6 md:py-4 md:text-2xl">
                {solution.title}
              </AccordionTrigger>

              <AccordionContent className="font-dm px-4 py-2 text-sm text-gray-600 md:px-6 md:py-4 md:text-lg">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="mb-4">{solution.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 rounded-full bg-[#0239FE] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 md:text-base"
                  >
                    Learn More
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </motion.button>
                </motion.div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Image Section with Animation */}
        <div className="w-full">
          <div className="h-100 min-w-125">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage}
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex w-full items-center justify-center"
              >
                <Image
                  src={currentImage}
                  alt="Solutions"
                  width={500}
                  height={400}
                  className="h-auto w-full rounded-lg"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
