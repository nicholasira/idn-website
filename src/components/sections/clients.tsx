import Image from "next/image";
import { clients } from "@/lib/types/clients";

export default function ClientsSection() {
  return (
    <section className="py-8 md:py-12 px-6 md:px-8">
      <p className="text-center md:text-left text-base md:text-lg text-gray-500 mb-4 md:mb-6 font-normal font-crimson">
        Trusted by:
      </p>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 place-items-center">
        {clients.map((client) => (
          <div key={client.id} className="flex items-center justify-center">
            <Image
              src={client.logo}
              alt={client.name}
              width={60}
              height={60}
              className="w-12 md:w-15 h-12 md:h-15 object-contain grayscale active:grayscale-0 transition"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
