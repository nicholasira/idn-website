import Hero from "@/components/sections/hero";
import Clients from "@/components/sections/clients";
import WhoWeAre from "@/components/sections/who-we-are";
import OurSolutions from "@/components/sections/our-solutions";
import WhyChooseUs from "@/components/sections/why-choose-us";
import Testimonials from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <WhoWeAre />
      <OurSolutions />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
