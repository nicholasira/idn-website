export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    quote:
      "IDN delivered reliable power and network solutions that transformed our operations. Their professionalism and attention to detail are unmatched.",
    name: "Adewale Johnson",
    role: "Operations Manager",
    company: "Logistics Africa",
    avatar: "/avatar.svg",
  },
  {
    id: "testimonial-2",
    quote:
      "Working with IDN was seamless. Their team understood our needs and delivered beyond expectations.",
    name: "Fatima Bello",
    role: "Head of IT",
    company: "Fintech Solutions Ltd",
    avatar: "/avatar.svg",
  },
  {
    id: "testimonial-3",
    quote:
      "From consultation to deployment, IDN provided outstanding service and support. Highly recommended.",
    name: "Michael Okafor",
    role: "Facility Manager",
    company: "Commercial Properties NG",
    avatar: "/avatar.svg",
  },
];
