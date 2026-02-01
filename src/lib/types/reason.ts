import { Shield, Brain, CheckCircle } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface Reason {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const reasons: Reason[] = [
  {
    id: 1,
    title: "Reliability",
    description:
      "We build proven network and digital systems engineered for long-term stability and consistent performance, even in high-demand environments.",
    icon: Shield,
    color: "text-[#0239FE]",
  },
  {
    id: 2,
    title: "Expertise",
    description:
      "With our team of skilled professionals, this allows us to design and execute solutions with precision, accuracy, and industry-grade standards.",
    icon: Brain,
    color: "text-[#0239FE]",
  },
  {
    id: 3,
    title: "Impact",
    description:
      "We stay ahead of emerging technologies in energy, networking, and digital automation, offering our solutions to keep your business future-focused.",
    icon: CheckCircle,
    color: "text-[#0239FE]",
  },
];
