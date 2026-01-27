import { reasons } from "@/lib/types/reason";

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto py-8 md:py-12 px-4 md:px-6">
      <h2 className="mx-auto w-fit text-center font-semibold text-lg md:text-xl text-[#222] mb-8 md:mb-12 rounded-lg bg-[#F0F8FE] px-4 md:px-6 py-1.5 md:py-2 tracking-wide uppercase shadow-sm font-crimson">
        Why Choose Us
      </h2>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {reasons.map((reason) => {
          const Icon = reason.icon;
          return (
            <div
              key={reason.id}
              className="bg-[#F0F8FE] rounded-lg p-6 md:p-8 text-center flex flex-col items-center"
            >
              <div className={`${reason.color} mb-4 md:mb-6`}>
                <Icon
                  size={60}
                  strokeWidth={1.5}
                  className="rounded-full bg-white p-1 md:p-2"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-black mb-2 md:mb-4 font-crimson">
                {reason.title}
              </h3>
              <p className="font-normal text-sm md:text-base text-gray-600 leading-relaxed font-dm">
                {reason.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
