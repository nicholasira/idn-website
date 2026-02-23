export type Solution = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export const solutions: Solution[] = [
  {
    id: "alternative-power",
    title: "Alternative Power Solutions",
    description:
      "We provide reliable and sustainable alternative power systems including solar, inverters, and hybrid energy solutions tailored to your business needs.",
    image: "/our-solutions.svg",
  },
  {
    id: "network-infrastructure",
    title: "Network Infrastructure",
    description:
      "Design, deployment, and maintenance of secure and scalable network infrastructure for enterprises and institutions.",
    image: "/our-solutions2.svg",
  },
  {
    id: "digital-systems",
    title: "Digital Systems Integration",
    description:
      "We integrate modern digital systems to optimize operations, improve efficiency, and support digital transformation.",
    image: "/our-solutions3.svg",
  },
];
