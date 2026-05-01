import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { Search, Layers, Palette, Rocket, type LucideIcon } from "lucide-react";
import { easeOut, viewportOnce, timing } from "@/lib/motion";

interface Step {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding user needs, business goals, and defining the problem clearly.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Define",
    description:
      "Structuring ideas into clear user flows, information architecture, and strategy.",
    Icon: Layers,
  },
  {
    number: "03",
    title: "Design",
    description:
      "Creating intuitive interfaces, visual systems, and meaningful interactions.",
    Icon: Palette,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Refining, testing, and delivering polished solutions ready for real-world use.",
    Icon: Rocket,
  },
];

interface StepCardProps {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const StepCard = ({ step, index, total, progress }: StepCardProps) => {
  // Each step's "center" position in scroll progress (0..1)
  const center = total > 1 ? index / (total - 1) : 0.5;
  const span = 1 / Math.max(total - 1, 1);

  // Distance from center → 0 when active, 1 when far
  const opacity = useTransform(progress, (p) => {
    const d = Math.min(Math.abs(p - center) / span, 1);
    return 1 - d * 0.5; // 1 → 0.5
  });
  const scale = useTransform(progress, (p) => {
    const d = Math.min(Math.abs(p - center) / span, 1);
    return 1 - d * 0.1; // 1 → 0.9
  });
  const glowOpacity = useTransform(progress, (p) => {
    const d = Math.min(Math.abs(p - center) / span, 1);
    // Glow intensely when centered, fade out faster when leaving
    return Math.max(0, 1 - d * 1.5); 
  });

  const { Icon } = step;

  return (
    <div className="shrink-0 w-[280px] sm:w-[320px] md:w-[380px] h-full flex items-center justify-center px-4">
      <motion.div
        style={{ opacity, scale }}
        className="w-full flex flex-col items-center text-center group"
      >
        {/* Big Icon */}
        <div className="mb-8 sm:mb-10 relative flex items-center justify-center">
           {/* Active scroll glow (Driven by framer-motion scroll progress) */}
           <motion.div 
              style={{ opacity: glowOpacity }}
              className="absolute inset-0 bg-primary/30 blur-[40px] rounded-full scale-150 z-0 pointer-events-none" 
           />
           {/* Hover glow (Fallback for manual interaction) */}
           <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />
           
           {/* Using a drop shadow to give the Lucide icon a bit of depth */}
           <Icon 
              className="w-24 h-24 sm:w-32 sm:h-32 text-white/90 drop-shadow-[0_10px_20px_rgba(255,255,255,0.15)] relative z-10 transition-transform duration-500 group-hover:-translate-y-2" 
              strokeWidth={1} 
           />
        </div>

        {/* Heading */}
        <h3 className="text-2xl sm:text-[28px] font-medium tracking-tight text-foreground mb-3">
          {step.title}
        </h3>

        {/* Short Line */}
        <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-[280px] sm:max-w-[320px]">
          {step.description}
        </p>
      </motion.div>
    </div>
  );
};

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.4,
  });

  const total = steps.length;
  // Gap is 1.5rem (gap-6). Card width is 380px on desktop.
  // We use `380px + 1.5rem` = ~404px as the slide distance for desktop.
  // To handle responsiveness, let's use a safe average or clamp.
  const slideDistance = `clamp(304px, 350px, 404px)`; 
  const x = useTransform(smooth, [0, 1], [`calc(0 * ${slideDistance})`, `calc(-${total - 1} * ${slideDistance})`]);

  // Progress bar width
  const barWidth = useTransform(smooth, (v) => `${v * 100}%`);
  const dotLeft = useTransform(smooth, (v) => `${v * 100}%`);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative w-full bg-background"
      style={{ height: `${total * 60}vh` }}
    >
      {/* Pinned horizontal scroll (All Devices) */}
      <div className="flex flex-col sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle parallax background */}
        <motion.div
          aria-hidden
          style={{
            x: useTransform(smooth, [0, 1], ["0%", "-5%"]),
          }}
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
        >
          <div
            className="w-[120%] h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(230,184,59,0.6), transparent 40%), radial-gradient(circle at 70% 60%, rgba(224,216,204,0.4), transparent 45%)",
            }}
          />
        </motion.div>

        {/* Header — normal flex item */}
        <div className="relative w-full z-20 pt-16 lg:pt-20 shrink-0">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl lg:max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-medium">
                Process
              </span>
              <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
                How I <span className="text-gradient-gold">Work</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                A structured approach to turning ideas into meaningful digital
                experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal track — takes remaining space */}
        <div className="relative flex-1 w-full min-h-0 flex items-center overflow-visible">
          <motion.div
            style={{ x }}
            className="flex items-center gap-6 w-max"
          >
            {/* Leading Spacer to align with the max-w-[1280px] container */}
            <div className="shrink-0 w-6 sm:w-10 lg:w-[calc(max(4rem,(100vw-1280px)/2+4rem))]" />

            {steps.map((s, i) => (
              <StepCard
                key={s.number}
                step={s}
                index={i}
                total={total}
                progress={smooth}
              />
            ))}

            {/* Trailing Spacer */}
            <div className="shrink-0 w-6 sm:w-10 lg:w-[calc(max(4rem,(100vw-1280px)/2+4rem))]" />
          </motion.div>
        </div>

        {/* Progress indicator */}
        <div className="relative z-20 w-full pb-12 pt-6 shrink-0 flex flex-col items-center">
          <div className="w-[min(560px,60vw)]">
            <div className="relative h-px bg-white/10 rounded-full">
              <motion.div
                style={{ width: barWidth }}
                className="absolute left-0 top-0 h-px bg-gradient-gold rounded-full"
              />
              <motion.div
                style={{ left: dotLeft }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-primary"
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{ boxShadow: "0 0 16px rgba(230,184,59,0.7)" }}
                />
              </motion.div>
            </div>
            <div className="mt-4 flex justify-between text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
              {steps.map((s) => (
                <span key={s.number}>{s.number}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
