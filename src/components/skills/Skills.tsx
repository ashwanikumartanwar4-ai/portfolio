import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { easeOut, viewportOnce, stagger, timing } from "@/lib/motion";

interface Skill {
  number: string;
  title: string;
  skills: string;
}

const skillsData: Skill[] = [
  {
    number: "01",
    title: "UI/UX Design",
    skills: "Figma • Figma AI • Figma Auto Layout • Wireframing • Prototyping • User Research • Design Systems • Interaction Design • Information Architecture • Visual Design • Responsive Design",
  },
  {
    number: "02",
    title: "AI Tools",
    skills: "Figma AI • Midjourney • Adobe Firefly • Prompt Engineering • AI-assisted Design",
  },
  {
    number: "03",
    title: "Frontend",
    skills: "HTML5 • CSS3 • JavaScript • React.js",
  },
  {
    number: "04",
    title: "Soft Skills",
    skills: "Collaboration • Design Thinking • Problem Solving • Communication • Time Management",
  },
];

const rowVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: timing.card, delay: i * stagger.base, ease: easeOut },
  }),
};

const SkillRow = ({ skill, index }: { skill: Skill; index: number }) => {
  return (
    <motion.a
      href="#"
      variants={rowVariants}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="group relative block border-t border-white/[0.05] last:border-b transition-all duration-500 ease-out hover:bg-white/[0.02]"
    >
      {/* Desktop / tablet row */}
      <div className="hidden sm:grid grid-cols-12 items-center gap-6 py-8 sm:py-10 min-h-[110px] px-4 sm:px-8">
        {/* Number */}
        <div className="col-span-2 lg:col-span-2">
          <span
            className="block font-semibold tracking-tight text-white/10 group-hover:text-[#E6B83B]/40 transition-colors duration-500 text-[80px] lg:text-[110px] leading-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {skill.number}
          </span>
        </div>

        {/* Title + skills */}
        <div className="col-span-9 lg:col-span-9 min-w-0">
          <h3 className="text-[20px] lg:text-[24px] font-semibold tracking-tight text-white/90 group-hover:text-[#E6B83B] transition-colors duration-500">
            {skill.title}
          </h3>
          <p className="mt-2 text-[14px] lg:text-[15px] text-white/50 leading-relaxed pr-8 transition-colors duration-500 group-hover:text-white/70">
            {skill.skills}
          </p>
        </div>

        {/* Arrow */}
        <div className="col-span-1 flex justify-end">
          <ArrowRight
            className="w-5 h-5 text-white/30 transition-all duration-500 ease-out group-hover:text-[#E6B83B] group-hover:translate-x-2"
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Mobile row */}
      <div className="sm:hidden py-8 px-4">
        <div className="flex items-start justify-between gap-4">
          <span
            className="font-semibold text-white/10 group-hover:text-[#E6B83B]/40 transition-colors duration-500 text-[44px] leading-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {skill.number}
          </span>
          <ArrowRight
            className="w-5 h-5 mt-2 text-white/30 transition-all duration-500 group-hover:text-[#E6B83B] group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </div>
        <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-white/90 group-hover:text-[#E6B83B] transition-colors duration-500">
          {skill.title}
        </h3>
        <p className="mt-2 text-[14px] text-white/50 leading-relaxed transition-colors duration-500 group-hover:text-white/70">
          {skill.skills}
        </p>
      </div>
    </motion.a>
  );
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative w-full bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: timing.text, ease: easeOut }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center mb-16 sm:mb-24"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
            Skills
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Things I'm <span className="text-gradient-gold">Good At</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A combination of design thinking, visual skills, and tools I use to
            build meaningful digital experiences.
          </p>
        </motion.div>

        {/* Editorial list */}
        <div className="flex flex-col">
          {skillsData.map((skill, i) => (
            <SkillRow key={skill.number} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
