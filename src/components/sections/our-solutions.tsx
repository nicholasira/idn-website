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
    solutions.find((solution) => solution.id === openItem)?.image ||
    solutions[0].image;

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
        <Accordion
          type="single"
          collapsible
          className="w-full"
          value={openItem}
          onValueChange={(value) => setOpenItem(value)}
        >
          {solutions.map((solution) => (
            <AccordionItem
              key={solution.id}
              value={solution.id}
              className="border-0 mb-3 md:mb-4 font-crimson"
            >
              <AccordionTrigger className="bg-[#F0F8FE] active:bg-[#E0F2FE] px-4 md:px-6 py-2 md:py-4 rounded-lg text-lg md:text-2xl font-semibold text-black">
                {solution.title}
              </AccordionTrigger>

              <AccordionContent className="px-4 md:px-6 py-2 md:py-4 text-sm md:text-lg text-gray-600 font-dm">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="mb-4">{solution.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#0239FE] text-white px-6 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4"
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
        <div className="w-full flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full"
            >
              <Image
                src={currentImage}
                alt="Solutions"
                width={500}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
