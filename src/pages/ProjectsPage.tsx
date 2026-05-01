import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ecommerceThumb from "@/assets/Ecommerce thumb.png";
import agnoviaThumb from "@/assets/Agnovia thumb.png";
import flowFiThumb from "@/assets/Flow Fi thumb.png";
import { easeOut, viewportOnce, timing } from "@/lib/motion";

const allProjects = [
  {
    id: 1,
    title: "Flow Fi",
    description: "Smarter finance for a faster world.",
    tags: ["Mobile", "UI/UX"],
    image: flowFiThumb,
    category: "App",
    link: "https://www.figma.com/proto/dxTe3xPTx6dkRX68d6QfEw/Fintech?node-id=54-1748&t=jpm0S8v2Ad2z0LO6-1",
  },
  {
    id: 2,
    title: "E-Commerce",
    description: "Modern shopping experience.",
    tags: ["Web", "UI/UX"],
    image: ecommerceThumb,
    category: "Web",
    link: "https://www.figma.com/proto/SU8OlLVmfkn70g2USFc3Ne/Tech?node-id=97-2&t=z0RC4z7Eb691hs7U-",
  },
  {
    id: 3,
    title: "Agnovia",
    description: "Revolutionizing Agriculture.",
    tags: ["Web", "SaaS"],
    image: agnoviaThumb,
    category: "Web",
    link: "https://agnovia-agriculture.netlify.app/",
  },
  {
    id: 4,
    title: "Taskify App",
    description: "Task management for remote teams.",
    tags: ["App", "UI/UX"],
    image: flowFiThumb,
    category: "App",
    link: "#",
  },
  {
    id: 5,
    title: "HealthConnect",
    description: "Telemedicine platform for doctors.",
    tags: ["Web", "UI/UX"],
    image: ecommerceThumb,
    category: "UI/UX",
    link: "#",
  },
  {
    id: 6,
    title: "Lumina",
    description: "Smart home control center.",
    tags: ["App", "IoT"],
    image: agnoviaThumb,
    category: "App",
    link: "#",
  },
  {
    id: 7,
    title: "Nexus Dashboard",
    description: "Analytics dashboard for enterprise.",
    tags: ["Dashboard", "UI/UX"],
    image: flowFiThumb,
    category: "UI/UX",
    link: "#",
  },
  {
    id: 8,
    title: "CryptoWallet",
    description: "Secure and easy crypto transactions.",
    tags: ["App", "Fintech"],
    image: ecommerceThumb,
    category: "App",
    link: "#",
  },
  {
    id: 9,
    title: "Elevate",
    description: "Fitness coaching and tracking.",
    tags: ["App", "UI/UX"],
    image: agnoviaThumb,
    category: "UI/UX",
    link: "#",
  }
];

const categories = ["All", "UI/UX", "Web", "App"];

const getGridClasses = (index: number) => {
  const i = index % 9;

  // Row 1 (0, 1, 2) - Left Wide, Right Two Stacked
  if (i === 0) return "col-span-1 md:col-span-2 row-span-2 min-h-[400px] lg:min-h-[500px]"; // Large horizontal
  if (i === 1) return "col-span-1 md:col-span-1 row-span-1 min-h-[240px]"; // Small stacked 1
  if (i === 2) return "col-span-1 md:col-span-1 row-span-1 min-h-[240px]"; // Small stacked 2

  // Row 2 (3, 4, 5) - Three Equal Medium
  if (i === 3) return "col-span-1 md:col-span-1 row-span-1 min-h-[300px]";
  if (i === 4) return "col-span-1 md:col-span-1 row-span-1 min-h-[300px]";
  if (i === 5) return "col-span-1 md:col-span-1 row-span-1 min-h-[300px]";

  // Row 3 (6, 7, 8) - Left Two Stacked, Right Wide
  if (i === 6) return "col-span-1 md:col-span-1 row-span-1 min-h-[240px]"; // Small stacked 1
  if (i === 7) return "col-span-1 md:col-span-1 row-span-1 min-h-[240px]"; // Small stacked 2
  if (i === 8) return "col-span-1 md:col-span-2 row-span-2 min-h-[400px] lg:min-h-[500px]"; // Large horizontal

  return "col-span-1 md:col-span-1 row-span-1";
};

const testimonials = [
  {
    quote: "Ashwani transformed our vision into a stunning reality. His attention to detail and design intuition are unmatched.",
    name: "Sarah Jenkins",
    role: "Product Manager at TechFlow",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    quote: "A truly premium experience from start to finish. The final product exceeded all our expectations.",
    name: "David Chen",
    role: "Founder, Innovate Co.",
    avatar: "https://i.pravatar.cc/150?u=david",
  },
  {
    quote: "His ability to balance aesthetics with user functionality is rare. Highly recommended for any high-end project.",
    name: "Elena Rodriguez",
    role: "UX Director",
    avatar: "https://i.pravatar.cc/150?u=elena",
  }
];

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? allProjects
    : allProjects.filter(p => p.tags.includes(activeCategory) || p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0B0F14] selection:bg-primary/30 selection:text-primary-foreground font-inter overflow-x-hidden text-foreground">

      {/* Minimal Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F14]/70 backdrop-blur-xl border-b border-white/5 py-5 transition-all">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <Link to="/" className="font-bold tracking-tight text-xl text-white transition-opacity hover:opacity-80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ashwani <span className="text-primary glow-text-subtle">Tanwar</span>
          </Link>
          <Link to="/" className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition-all">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="pt-32 lg:pt-40 pb-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* 1. COMPACT HERO SECTION */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: timing.text, ease: easeOut }}
            className="mb-12 lg:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/90 block mb-3">
                Selected Works
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white m-0" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                All <span className="text-gradient-gold">Projects</span>
              </h1>
            </div>
            <div className="max-w-[320px]">
              <p className="text-[15px] text-muted-foreground leading-relaxed m-0">
                A curated selection of digital experiences built with a focus on minimalism, aesthetics, and user-centric design.
              </p>
            </div>
          </motion.header>

          {/* 2. FILTER PILLS */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${activeCategory === category
                      ? "bg-primary/10 border-primary text-primary shadow-[0_0_20px_rgba(230,184,59,0.15)]"
                      : "bg-white/[0.02] border-white/5 text-muted-foreground hover:bg-white/[0.06] hover:text-white border-transparent"
                    } border`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* 3. ASYMMETRIC BENTO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-min mb-32">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className={`group relative flex flex-col overflow-hidden rounded-[20px] lg:rounded-[24px] border border-white/5 bg-[#12161D] shadow-[0_4px_24px_rgba(0,0,0,0.2)] transition-all duration-500 hover:scale-[1.01] hover:border-primary/40 hover:shadow-[0_0_30px_rgba(230,184,59,0.1)] ${getGridClasses(index)}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />

                  {/* Image Background */}
                  <div className="absolute inset-0 w-full h-full p-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-60 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/60 to-transparent pointer-events-none" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between z-10">
                    <div className="pr-4">
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-2">
                        {project.category}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-[13px] sm:text-sm text-white/60 line-clamp-1 max-w-[90%]">
                        {project.description}
                      </p>
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-gradient-gold hover:text-black hover:border-transparent shrink-0 backdrop-blur-sm"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* 4. TESTIMONIALS SECTION */}
          <section className="mb-32 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,184,59,0.04),transparent_50%)] pointer-events-none" />

            <div className="text-center mb-12 relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary block mb-3">
                Client Feedback
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Words of Trust
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {testimonials.map((testimonial, i) => (
                <div key={i} className="p-8 rounded-[24px] border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.04] hover:border-white/10">
                  <div className="text-primary text-4xl font-serif leading-none mb-4 opacity-50">"</div>
                  <p className="text-[14px] text-muted-foreground/80 leading-relaxed mb-8 min-h-[80px]">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full grayscale opacity-80" />
                    <div>
                      <div className="text-[13px] font-semibold text-white tracking-wide">{testimonial.name}</div>
                      <div className="text-[11px] text-primary/70">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. MINIMAL CTA SECTION */}
          <section className="py-20 relative overflow-hidden rounded-[32px] border border-white/5 bg-[#12161D] text-center flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,184,59,0.08),transparent_60%)] pointer-events-none" />

            <div className="relative z-10 max-w-lg px-6">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Have a project in mind?
              </h2>
              <p className="text-[15px] text-muted-foreground/80 mb-8 leading-relaxed">
                Let's craft something beautiful and highly functional together.
              </p>
              <a
                href="mailto:hello@example.com"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-[#0B0F14] text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(230,184,59,0.3)] hover:shadow-[0_0_30px_rgba(230,184,59,0.5)]"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default ProjectsPage;
