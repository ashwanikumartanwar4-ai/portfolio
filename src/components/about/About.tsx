import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import workspace from "@/assets/about-workspace.jpg";

interface State {
  label: string;
  heading: React.ReactNode;
  description?: string;
  points?: string[];
}

const states: State[] = [
  {
    label: "Who I Am",
    heading: (
      <>
        Designing <span className="text-gradient-gold">clarity</span> in a complex digital world
      </>
    ),
    description:
      "It started with curiosity — I was always interested in how people interact with apps and websites, and why some feel easy to use while others don't. That curiosity slowly turned into something deeper. I began exploring how design can actually simplify things and make experiences feel natural.\n\nNow, I work as a UI/UX designer and developer, focused on creating digital experiences that are clean, intuitive, and genuinely useful.",
  },
  {
    label: "What I Do",
    heading: (
      <>
        Turning ideas into <span className="text-gradient-gold">seamless</span> digital experiences
      </>
    ),
    description:
      "When I work on a project, I try to understand the problem first — what users need, what the business wants, and how everything connects. From there, I design flows and interfaces that feel simple and clear.\n\nI also build what I design, which helps me make sure the final product isn't just good-looking, but actually works well in real use.",
  },
  {
    label: "What Sets Me Apart",
    heading: (
      <>
        Where design meets <span className="text-gradient-gold">structured thinking</span>
      </>
    ),
    points: [
      "I try to keep things simple instead of overcomplicating",
      "I think in terms of complete flows, not just screens",
      "I care about how things actually work, not just how they look",
      "I design and build, so there's no gap between idea and execution",
      "I focus on creating experiences that feel smooth and natural",
    ],
  },
];

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  // Parallax for image
  const imageY = useTransform(smooth, [0, 1], [0, -40]);
  const imageScale = useTransform(smooth, [0, 1], [1, 1.03]);

  useMotionValueEvent(smooth, "change", (v) => {
    const total = states.length;
    // Map progress into discrete states with comfortable thresholds
    const idx = Math.min(total - 1, Math.max(0, Math.floor(v * total * 0.999)));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const current = states[activeIndex];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full bg-background"
      style={{ height: "280vh" }}
    >
      {/* Sticky stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="mx-auto max-w-[1280px] h-full px-6 sm:px-10 lg:px-16">
          <div className="grid h-full grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
            {/* LEFT — Text states */}
            <div className="lg:col-span-3 relative flex flex-col justify-center min-h-[60vh]">
              {/* Sticky label */}
              <div className="mb-8 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
                  About
                </span>
                <span className="h-px w-12 bg-white/15" />
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(states.length).padStart(2, "0")}
                </span>
              </div>

              {/* Crossfading state content */}
              <div className="relative min-h-[340px] sm:min-h-[380px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <span className="text-[12px] uppercase tracking-[0.2em] text-muted-foreground/80">
                      {current.label}
                    </span>
                    <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                      {current.heading}
                    </h2>

                    {current.description && (
                      <p className="mt-6 text-base sm:text-lg text-foreground/65 leading-relaxed max-w-xl whitespace-pre-line">
                        {current.description}
                      </p>
                    )}

                    {current.points && (
                      <ul className="mt-8 space-y-3.5 max-w-xl">
                        {current.points.map((point, i) => (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.5,
                              delay: 0.15 + i * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex items-start gap-3 text-foreground/75"
                          >
                            <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                              <Check className="h-3 w-3 text-primary" strokeWidth={2.5} />
                            </span>
                            <span className="text-base sm:text-[17px] leading-relaxed">
                              {point}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Vertical progress dots */}
              <div className="mt-12 flex items-center gap-3">
                {states.map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-500 ease-out ${
                        i === activeIndex
                          ? "w-10 bg-gradient-gold"
                          : i < activeIndex
                          ? "w-6 bg-foreground/30"
                          : "w-6 bg-foreground/10"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Constant parallax image */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="relative h-[78vh] w-full overflow-hidden rounded-[24px]">
                <motion.img
                  src={workspace}
                  alt="Cinematic designer workspace"
                  loading="lazy"
                  width={832}
                  height={1216}
                  style={{ y: imageY, scale: imageScale }}
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                />
                {/* Subtle gradient wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at top right, rgba(170,137,95,0.18), transparent 60%)",
                  }}
                />
              </div>
            </div>

            {/* Mobile background image */}
            <div className="lg:hidden absolute inset-0 -z-10 opacity-35">
              <img
                src={workspace}
                alt=""
                aria-hidden
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-background/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
