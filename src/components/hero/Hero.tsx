import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-section-bg.png";
import Navbar from "./Navbar";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

interface HeroProps {
  introDone?: boolean;
}

const TYPEWRITER_TEXTS = ["UI-UX Designer", "Your Next Collaborative Partner"];

const floatOrbs = {
  animate: {
    y: [0, -18, 0],
    x: [0, 10, 0],
    scale: [1, 1.05, 1],
  },
  transition: {
    duration: 12,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

const Hero = ({ introDone = true }: HeroProps) => {
  // Track mouse position for 3D Parallax effect
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { damping: 40, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 40, stiffness: 150 });

  // Typewriter effect state
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(55);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!introDone) return;

    const handleType = () => {
      const i = loopNum % TYPEWRITER_TEXTS.length;
      const fullText = TYPEWRITER_TEXTS[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      // Typing speed: faster when typing, slightly faster when deleting
      setTypingSpeed(isDeleting ? 25 : 55);

      if (!isDeleting && text === fullText) {
        // Pause at the end of the word
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === "") {
        // Move to the next word
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, introDone]);

  // Translate background slightly opposite to mouse
  const bgX = useTransform(smoothX, [0, 1], ["-3%", "3%"]);
  const bgY = useTransform(smoothY, [0, 1], ["-3%", "3%"]);

  // Dynamic interactive lighting
  const lightBackground = useMotionTemplate`radial-gradient(1200px circle at ${useTransform(smoothX, (v) => v * 100)}% ${useTransform(smoothY, (v) => v * 100)}%, rgba(230,184,59,0.12), transparent 50%)`;

  return (
    <section className="relative w-full h-screen min-h-[720px] overflow-hidden bg-background">
      <Navbar />

      {/* Background Container with Parallax & Ambient Breathing */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ x: bgX, y: bgY }}
      >
        <motion.div
          animate={{ scale: [1.05, 1.1, 1.05] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={heroBg}
            alt="Cinematic designer workspace with monitor displaying UI design"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute -left-24 top-24 z-10 h-64 w-64 rounded-full bg-[#E6B83B]/10 blur-3xl pointer-events-none"
        {...floatOrbs}
      />
      <motion.div
        className="absolute right-[-6rem] bottom-24 z-10 h-72 w-72 rounded-full bg-white/5 blur-3xl pointer-events-none"
        animate={{ y: [0, 20, 0], x: [0, -8, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Interactive Light Overlay tracking the mouse */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none mix-blend-screen"
        style={{ background: lightBackground }}
      />

      {/* Gradient overlay to ensure text readability */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(15,17,21,0.92), rgba(15,17,21,0.5) 55%, rgba(15,17,21,0.1))",
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: "var(--gradient-vignette)" }} />
      {/* Grain */}
      <div className="grain-overlay z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center pointer-events-none">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:pl-24 lg:pr-12 pointer-events-auto">
          <div className="max-w-2xl">
            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate={introDone ? "show" : "hidden"}
              custom={0}
              className="mt-7 text-[44px] sm:text-6xl lg:text-[88px] leading-[0.95] font-semibold tracking-tight text-foreground"
            >
              Hi, I'm
              <br />
              <span className="text-gradient-gold">Ashwani</span>
            </motion.h1>

            {/* Typewriter Role */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={introDone ? "show" : "hidden"}
              custom={1}
              className="mt-6 text-xl sm:text-2xl lg:text-3xl font-medium text-white/90 font-serif h-10 flex items-center"
            >
              <span className="text-white/70 mr-2"></span>
              {text}
              <span className="animate-pulse text-[#E6B83B] ml-1 text-2xl sm:text-3xl lg:text-4xl">|</span>
            </motion.div>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={introDone ? "show" : "hidden"}
              custom={2}
              className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              UI/UX Designer crafting intuitive digital experiences that are
              beautiful & impactful.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={introDone ? "show" : "hidden"}
              custom={3}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium transition-all duration-300 hover:brightness-90"
                style={{ boxShadow: "var(--glow-gold)" }}
              >
                View My Work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-foreground border border-white/15 hover:border-white/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                Hire Me
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
