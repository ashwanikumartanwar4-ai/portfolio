import { motion } from "framer-motion";
import { Briefcase, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { easeOut, viewportOnce, stagger, timing } from "@/lib/motion";

interface ExperienceItem {
  company: string;
  role: string;
  impact: string;
  time: string;
  type: "Internship" | "Freelance";
  icon: LucideIcon;
}

const items: ExperienceItem[] = [
  {
    company: "CypherXelites",
    role: "Freelancer",
    impact: "Delivered client-focused designs improving engagement and usability.",
    time: "2025 – Present",
    type: "Freelance",
    icon: Briefcase,
  },
  {
    company: "Trivana Hospitality LLP",
    role: "Web Designer",
    impact: "Improved website usability and navigation by designing clear, user-centered interfaces and structured layouts.",
    time: "Apr 2025 – May 2025",
    type: "Internship",
    icon: Building2,
  },
  {
    company: "IBM",
    role: "Web Development Intern",
    impact: "Bridged design and development by converting UI concepts into functional interfaces.",
    time: "Jun 2024 – Aug 2024",
    type: "Internship",
    icon: Building2,
  },
  {
    company: "Starting Core",
    role: "Web Development Intern",
    impact: "Delivered a high-performing team project that secured 2nd position by building responsive and well-structured web interfaces.",
    time: "Jan 2023 – Feb 2023",
    type: "Internship",
    icon: Building2,
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: timing.card, delay: i * stagger.base, ease: easeOut },
  }),
};

const ExperienceRow = ({ item, index }: { item: ExperienceItem; index: number }) => {
  const Icon = item.icon;
  return (
    <motion.div
      variants={itemVariants}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="group relative pl-10 sm:pl-16 py-3 transition-all duration-500"
    >
      {/* Timeline dot */}
      <span
        className="absolute left-[14px] sm:left-[18px] top-9 sm:top-10 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-primary transition-all duration-500"
        style={{ boxShadow: "0 0 0 4px rgba(15,17,21,1), 0 0 16px rgba(230,184,59,0.35)" }}
      />
      <span className="absolute left-[14px] sm:left-[18px] top-9 sm:top-10 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />

      {/* The Card */}
      <div className="relative z-10 w-full rounded-none border border-transparent p-5 sm:p-6 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.025] group-hover:z-20 group-hover:bg-white/[0.03] group-hover:border-white/[0.08] group-hover:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.5),0_0_30px_rgba(230,184,59,0.12)]">

        {/* Desktop: 3-column row */}
        <div className="hidden md:grid grid-cols-12 items-center gap-6">
          {/* Logo + Company */}
          <div className="col-span-4 flex items-center gap-4 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] transition-colors duration-500 group-hover:border-primary/40 group-hover:bg-primary/5">
              <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
            </span>
            <span className="truncate text-[17px] font-semibold tracking-tight text-foreground transition-colors duration-300">
              {item.company}
            </span>
          </div>

          {/* Role */}
          <div className="col-span-4 min-w-0">
            <span className="text-[15px] font-medium text-foreground/80 group-hover:text-primary transition-colors duration-300">
              {item.role}
            </span>
          </div>

          {/* Impact */}
          <div className="col-span-4 min-w-0">
            <p className="text-[14px] text-muted-foreground leading-relaxed pr-4">
              {item.impact}
            </p>
          </div>
        </div>

        {/* Mobile stack */}
        <div className="md:hidden">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] group-hover:border-primary/40 group-hover:bg-primary/5">
              <Icon className="h-[18px] w-[18px] text-primary" strokeWidth={1.5} />
            </span>
            <span className="text-[17px] font-semibold tracking-tight text-foreground">
              {item.company}
            </span>
          </div>
          <p className="mt-4 text-[15px] font-medium text-foreground/90 group-hover:text-primary">{item.role}</p>
          <p className="mt-1.5 text-[14px] text-muted-foreground leading-relaxed">
            {item.impact}
          </p>
        </div>

        {/* Bottom meta */}
        <div className="mt-4 md:mt-3 md:pl-[3.75rem] flex items-center gap-2.5 text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-muted-foreground/60 font-medium">
          <span className="group-hover:text-foreground/80 transition-colors duration-300">{item.time}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span className="text-primary/80 group-hover:text-primary transition-colors duration-300">{item.type}</span>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: timing.text, ease: easeOut }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center mb-14 sm:mb-20"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
            Experience
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Experience & <span className="text-gradient-gold">Work</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Hands-on experience through internships, freelance work, and
            real-world design projects.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <span
            aria-hidden
            className="absolute left-[14px] sm:left-[18px] top-2 bottom-2 w-px bg-white/10"
          />

          <div className="flex flex-col gap-6 sm:gap-10">
            {items.map((item, i) => (
              <ExperienceRow key={item.company} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
