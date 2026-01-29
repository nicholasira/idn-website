import Image from "next/image";

export function DirectorQuote() {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Quote */}
          <div className="relative p-8 md:p-10">
            <div className="text-4xl md:text-5xl text-[#0239FE] font-serif font-bold absolute top-0 left-4">
              &ldquo;
            </div>
            <blockquote className="relative z-10 space-y-6">
              <p className="text-xl md:text-3xl font-semibold text-black leading-relaxed italic font-crimson">
                At IDN Associates, we combine innovation to drive a seamless
                strategic focus for suitable client outcomes. From conception to
                project delivery, our team has refined the process over the
                years to solidify good project best business relationships.
              </p>
              <footer className="flex items-center gap-3 not-italic">
                {/* <div className="h-px flex-1 bg-gray-300"></div> */}
                <cite className="text-base md:text-lg  font-normal text-[#2E363B] font-dm">
                  Joe Okojie, Managing Director
                </cite>
              </footer>
            </blockquote>
            <div className="text-4xl md:text-5xl text-[#0239FE] font-serif font-bold absolute bottom-0 right-4 ">
              &rdquo;
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative h-89 overflow-hidden">
            <Image
              src="/construction-work.png"
              alt="Construction team at work"
              height={358}
              width={694}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
