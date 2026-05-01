import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { easeOut, viewportOnce, stagger, timing, hoverCard } from "@/lib/motion";
import ecommerceThumb from "@/assets/Ecommerce thumb.png";
import agnoviaThumb from "@/assets/Agnovia thumb.png";
import flowFiThumb from "@/assets/Flow Fi thumb.png";

interface Project {
  title: string;
  impact: string;
  tags: string[];
  image: string;
  featured?: boolean;
  link: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Project",
    impact: "Impact text goes here.",
    tags: ["E-commerce", "Web"],
    image: ecommerceThumb,
    featured: true,
    link: "https://www.figma.com/proto/SU8OlLVmfkn70g2USFc3Ne/Tech?node-id=97-2&t=z0RC4z7Eb691hs7U-",
  },
  {
    title: "Flow Fi",
    impact: "Smarter tech for a faster world.",
    tags: ["E-Commerce Platform"],
    image: flowFiThumb,
    link: "https://www.figma.com/proto/dxTe3xPTx6dkRX68d6QfEw/Fintech?node-id=54-1748&t=jpm0S8v2Ad2z0LO6-1",
  },
  {
    title: "Agnovia",
    impact: "Revolutionizing Agriculture Through Innovation.",
    tags: ["Agriculture", "Platform"],
    image: agnoviaThumb,
    link: "https://agnovia-agriculture.netlify.app/",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: i * 0.15,
      ease: [0.21, 0.47, 0.32, 0.98]
    },
  }),
};

interface CardProps {
  project: Project;
  index: number;
  size: "featured" | "small";
}

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const ProjectCard = ({ project, index, size }: CardProps) => {
  const isFeatured = size === "featured";
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          variants={cardVariants}
          custom={index}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          whileHover={hoverCard}
          whileTap={{ scale: 0.995 }}
          transition={{ duration: 0.3, ease: easeOut }}
          role="button"
          tabIndex={0}
          className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] shadow-[0_24px_80px_rgba(0,0,0,0.38)] transition-transform duration-500 hover:-translate-y-1 cursor-pointer outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${isFeatured ? "h-full min-h-[500px] lg:min-h-[820px]" : "h-full min-h-[380px] lg:min-h-[400px]"
            }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_40%),linear-gradient(to_bottom,rgba(10,12,16,0.02),rgba(10,12,16,0.92))] pointer-events-none" />

          {/* Image area */}
          <div className="relative flex-1 border-b border-white/10 overflow-hidden min-h-[140px]">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/12 to-black/30 pointer-events-none" />

            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/25 to-transparent pointer-events-none" />
          </div>

          {/* Copy area */}
          <div className="relative z-10 shrink-0 p-5 sm:p-6 lg:p-7">
            <div className="flex w-full items-end justify-between gap-4">
              <div className="min-w-0 max-w-[calc(100%-64px)]">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-primary/90">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {tag}
                      {tagIndex < project.tags.length - 1 && <span className="text-primary/60">•</span>}
                    </span>
                  ))}
                </div>

                <h3
                  className={`mt-3 font-semibold tracking-tight text-foreground ${isFeatured ? "text-2xl sm:text-[30px] lg:text-[34px]" : "text-xl sm:text-[23px]"
                    }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`mt-2 leading-relaxed text-muted-foreground ${isFeatured ? "max-w-xl text-[15px] sm:text-[16px]" : "text-[14px] sm:text-[15px]"
                    }`}
                >
                  {project.impact}
                </p>
              </div>

              <div className="shrink-0 w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center transition-all duration-500 group-hover:bg-gradient-gold group-hover:scale-110">
                <ArrowUpRight className="w-4 h-4 text-foreground transition-colors duration-500 group-hover:text-primary-foreground" />
              </div>
            </div>
          </div>
        </motion.div>
      </DialogTrigger>

      {/* Modal / Frame */}
      <DialogContent className="max-w-[95vw] lg:max-w-6xl w-full p-0 overflow-hidden border border-white/10 bg-[#0a0c10]/95 backdrop-blur-2xl shadow-2xl sm:rounded-[32px]">
        <div className="flex flex-col lg:flex-row h-full max-h-[90vh] lg:h-[700px]">
          {/* Left side data */}
          <div className="w-full lg:w-[45%] p-8 sm:p-12 lg:p-16 flex flex-col justify-between overflow-y-auto custom-scrollbar">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] uppercase tracking-[0.2em] text-primary/90 mb-8">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    {tag}
                    {tagIndex < project.tags.length - 1 && <span className="text-primary/60">•</span>}
                  </span>
                ))}
              </div>
              <DialogTitle className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-6 leading-tight">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {project.impact}
                <br /><br />
                This is a detailed view of the {project.title} case study. It showcases the high-end visual design and smooth animations implemented for the project, leading to significantly enhanced user engagement and successful deliverables.
              </DialogDescription>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:scale-[1.04] hover:brightness-90 shadow-[0_0_20px_rgba(230,184,59,0.3)]"
              >
                View Project
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right side carousel */}
          <div className="w-full lg:w-[55%] relative min-h-[300px] lg:min-h-0 bg-black/40 border-l border-white/10 flex items-center justify-center p-8 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none" />
            <Carousel className="w-full h-full flex flex-col items-center justify-center max-w-full">
              <CarouselContent className="h-full ml-0">
                <CarouselItem className="pl-0 flex items-center justify-center h-full">
                  <motion.img
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full max-h-[500px] lg:max-h-full object-cover rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.5)] border border-white/10"
                  />
                </CarouselItem>
                {/* Additional mock items for the carousel effect */}
                <CarouselItem className="pl-0 flex items-center justify-center h-full">
                  <div className="w-full h-full max-h-[500px] rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-muted-foreground shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
                    Additional Project Image
                  </div>
                </CarouselItem>
              </CarouselContent>
              <div className="flex gap-2 mt-6 absolute bottom-6 right-6">
                <CarouselPrevious className="static translate-y-0 bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white" />
                <CarouselNext className="static translate-y-0 bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white" />
              </div>
            </Carousel>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative w-full bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center mb-14 sm:mb-20"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
            Projects
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Selected <span className="text-gradient-gold">Work</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A collection of projects focused on solving real problems through
            thoughtful design.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {/* Featured */}
          <div className="lg:col-span-3 lg:row-span-2 min-h-[500px] lg:min-h-[820px]">
            <ProjectCard project={projects[0]} index={0} size="featured" />
          </div>

          {/* Small stacked */}
          <div className="lg:col-span-2">
            <ProjectCard project={projects[1]} index={1} size="small" />
          </div>
          <div className="lg:col-span-2">
            <ProjectCard project={projects[2]} index={2} size="small" />
          </div>
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: timing.text, ease: easeOut, delay: 0.2 }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <button
            type="button"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:scale-[1.04] hover:brightness-90"
            style={{ boxShadow: "var(--glow-gold)" }}
          >
            View All Projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
