import { MoveUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-5 md:px-6 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-20">
        {/* Base gradient image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/blue-grad.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* TOP-RIGHT: light pink highlight */}
        <div
          className="
            absolute
            z-10 
            -top-[25%] 
            -right-[20%] 
            h-130
            w-130
            rounded-full 
            bg-[#8B5CF6]/40
            blur-[160px]
          "
        />

        {/* BOTTOM-LEFT: purple highlight */}
        <div
          className="
            absolute 
            z-10
            -bottom-[30%] 
            -left-[25%] 
            h-140 
            w-140 
            rounded-full 
            bg-[#F6A6FF]/45
            blur-[180px]
          "
        />
      </div>

      {/* Content */}
      <h1 className="text-3xl md:text-6xl font-semibold max-w-4xl relative z-10 font-crimson text-black">
        Your <span className="text-[#120ECF] font-covered">Trusted</span>{" "}
        Partner for Power, Networks, and Digital Systems
      </h1>

      <p className="text-sm md:text-lg text-[#2E363B] mt-4 max-w-2xl relative z-10 font-dm">
        We deliver reliable power solutions, enterprise connectivity, and
        tailored digital systems that keep your operations running seamlessly
        and securely.
      </p>

      <button className="text-xs md:text-sm mt-8 rounded-full font-bold bg-white hover:bg-blue-700 px-3 md:px-6 py-2 md:py-3 text-[#0239FE] hover:text-white transition-colors relative z-10 flex items-center gap-2 font-crimson ">
        Get In Touch
        <span className="rounded-full bg-[#0239FE] p-1 md:p-1.5 text-white">
          <MoveUpRight className="w-3.5 md:w-4 h-3.5 md:h-4" />
        </span>
      </button>
    </section>
  );
}
