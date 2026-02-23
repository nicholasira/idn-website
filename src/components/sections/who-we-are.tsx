import Image from "next/image";
import { MoveUpRight } from "lucide-react";

export default function WhoWeAre() {
  return (
    <>
      <section className="max-w-7xl mx-auto py-8 md:py-12 px-4 md:px-6 ">
        <p className="mx-auto w-fit text-center font-semibold text-lg md:text-xl text-[#222] mb-6 md:mb-8 rounded-lg bg-[#F0F8FE] px-4 md:px-6 py-1.5 md:py-2 tracking-wide uppercase shadow-sm font-crimson">
          Who we are
        </p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 place-items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-normal mb-4 md:mb-6 text-black font-crimson">
              See the Big Picture
            </h2>
            <p className="font-normal text-base md:text-xl text-gray-700 mb-4 font-dm">
              <span className="font-bold text-black">At IDN,</span> We deliver
              end-to-end systems that keep operations running smoothly from
              alternative power solutions through our solar and inverter
              installations, to enterprise-grade fiber networking and secure
              intercommunication setups.
            </p>
            <p className="font-normal text-base md:text-xl text-gray-700 mb-4 font-dm">
              Our team also develops custom digital tools and workflow
              automation systems that help organizations improve efficiency,
              reduce downtime, and scale with confidence.
            </p>
            <p className="font-normal text-base md:text-xl text-gray-700 mb-6 md:mb-8 font-dm">
              We combine engineering expertise with forward thinking innovation
              to help businesses stay reliable, resilient, and ready for the
              future. faster, and deliver care that makes a difference.
            </p>

            <button className="text-xs md:text-sm mt-6 md:mt-8 rounded-full font-bold bg-[#2563eb] active:bg-[#1d4ed8] px-3 md:px-6 py-1.5 md:py-3 text-white active:text-white transition-colors flex items-center gap-2 font-crimson ">
              Learn More
              <span className="rounded-full bg-white p-1 md:p-1.5 text-black">
                <MoveUpRight className="w-3 md:w-4 h-3 md:h-4" />
              </span>
            </button>
          </div>

          <div>
            <Image
              src="/who-we-are.svg"
              alt="Who we are"
              width={500}
              height={400}
              className="rounded-xl"
            />
          </div>
        </div>
      </section>
    </>
  );
}
