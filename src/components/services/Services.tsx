import { motion } from "framer-motion";
import {
  PenTool,
  Layers,
  Search,
  ClipboardCheck,
  AppWindow,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { easeOut, viewportOnce, stagger, timing, hoverCard } from "@/lib/motion";

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  big?: boolean;
}

const services: Service[] = [
  {
    title: "UI/UX Design",
    description: "Designing intuitive and engaging user experiences that delight users and achieve business goals.",
    icon: PenTool,
    big: true,
  },
  {
    title: "Digital Product Design",
    description: "Crafting scalable digital products with clean interfaces, seamless flows, and impactful experiences.",
    icon: Layers,
  },
  {
    title: "UX Research",
    description: "Understanding users deeply through research, data, and insights to drive better decisions.",
    icon: Search,
  },
  {
    title: "UX Audit & Redesign",
    description: "Analyzing existing products to identify gaps and redesigning for better usability and impact.",
    icon: ClipboardCheck,
  },
  {
    title: "Landing Page Design",
    description: "High-converting landing pages that capture attention and drive real business results.",
    icon: AppWindow,
  },
  {
    title: "Web & App Design \n+ Development",
    description: "Designing and building fast, responsive, and scalable websites and applications.",
    icon: Layers, // Unused for big card visually, but required by interface
    big: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: timing.card, delay: i * stagger.base, ease: easeOut },
  }),
};

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const Icon = service.icon;
  const isBig = service.big;
  const num = `0${index + 1}`;

  const spanClass = index === 0 ? "lg:col-span-2" : index === 5 ? "lg:col-span-2" : "lg:col-span-1";

  const Graphic = () => {
    if (index === 0) {
      return (
        <svg className="absolute right-[-5%] bottom-[-10%] w-[65%] sm:w-[55%] h-auto text-white/[0.03] group-hover:text-[#E6B83B]/30 transition-colors duration-700 pointer-events-none" viewBox="0 0 200 200" fill="none">
          {/* Back panel */}
          <rect x="60" y="40" width="100" height="120" rx="6" stroke="currentColor" strokeWidth="1" fill="#0E0E10" transform="rotate(-15 100 100)" />
          <rect x="70" y="50" width="80" height="20" rx="3" stroke="currentColor" strokeWidth="0.5" transform="rotate(-15 100 100)" />
          <text x="80" y="64" fill="currentColor" fontSize="12" fontFamily="sans-serif" transform="rotate(-15 100 100)">Aa</text>
          
          {/* Front panel */}
          <rect x="90" y="50" width="100" height="130" rx="6" stroke="currentColor" strokeWidth="1.5" fill="#0E0E10" transform="rotate(-5 100 100)" />
          <rect x="100" y="65" width="80" height="25" rx="3" stroke="currentColor" strokeWidth="1" transform="rotate(-5 100 100)" />
          <path d="M100 110 L120 95 L140 105 L160 90 L180 110" stroke="currentColor" strokeWidth="1" fill="none" transform="rotate(-5 100 100)" />
          <circle cx="120" cy="140" r="12" stroke="currentColor" strokeWidth="1" transform="rotate(-5 100 100)" />
          <rect x="145" y="130" width="35" height="20" rx="2" stroke="currentColor" strokeWidth="1" transform="rotate(-5 100 100)" />
          <text x="135" y="105" fill="currentColor" fontSize="18" fontFamily="serif" transform="rotate(-5 100 100)">Aa</text>
          
          {/* Connecting lines / particles */}
          <circle cx="30" cy="120" r="1.5" fill="currentColor" />
          <circle cx="45" cy="150" r="1" fill="currentColor" />
          <circle cx="170" cy="40" r="2" fill="currentColor" />
          <path d="M30 120 L60 100" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
        </svg>
      );
    }
    if (index === 5) {
      return (
        <svg className="absolute right-[-5%] bottom-[-5%] w-[65%] sm:w-[55%] h-auto text-white/[0.03] group-hover:text-[#E6B83B]/30 transition-colors duration-700 pointer-events-none" viewBox="0 0 240 200" fill="none">
          {/* Laptop Base & Screen */}
          <path d="M40 150 L200 150 L220 160 L20 160 Z" fill="#1A1A1E" stroke="currentColor" strokeWidth="1" />
          <rect x="55" y="60" width="130" height="90" rx="4" fill="#0E0E10" stroke="currentColor" strokeWidth="1.5" />
          <rect x="65" y="70" width="110" height="70" rx="2" stroke="currentColor" strokeWidth="0.5" />
          
          {/* Code Icon inside laptop */}
          <text x="95" y="115" fill="currentColor" fontSize="24" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>

          {/* Mobile Phone */}
          <rect x="25" y="90" width="45" height="85" rx="6" fill="#0E0E10" stroke="currentColor" strokeWidth="1.5" transform="rotate(-10 45 130)" />
          <rect x="30" y="100" width="35" height="65" rx="3" stroke="currentColor" strokeWidth="0.5" transform="rotate(-10 45 130)" />
          <rect x="35" y="110" width="25" height="20" rx="2" fill="currentColor" fillOpacity="0.2" transform="rotate(-10 45 130)" />
          <circle cx="47.5" cy="170" r="2" fill="currentColor" transform="rotate(-10 45 130)" />

          {/* Particles */}
          <circle cx="210" cy="70" r="1.5" fill="currentColor" />
          <circle cx="100" cy="40" r="1" fill="currentColor" />
        </svg>
      );
    }
    return null;
  };

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      whileHover={hoverCard}
      whileTap={{ scale: 0.995 }}
      transition={{ duration: 0.3, ease: easeOut }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#0E0E10] border border-white/[0.05] p-8 sm:p-10 transition-all duration-500 hover:border-[#E6B83B]/20 ${spanClass} min-h-[380px] lg:min-h-[420px]`}
    >
      <Graphic />
      
      {/* Top Section */}
      <div className="relative z-10 flex flex-col items-start w-full">
        <span className="text-[14px] font-medium text-white/30 group-hover:text-[#E6B83B] transition-colors duration-500 mb-8">
          {num}
        </span>
        
        {!isBig && (
           <div className="w-[72px] h-[72px] rounded-full bg-[#1A1A1E] border border-white/[0.04] flex items-center justify-center mb-8 shadow-[inset_0_2px_10px_rgba(255,255,255,0.02)]">
             <Icon className="w-8 h-8 text-white/30 group-hover:text-[#E6B83B] transition-colors duration-500" strokeWidth={1.5} />
           </div>
        )}

        <h3 className={`font-semibold text-white mb-4 tracking-tight whitespace-pre-line ${isBig ? 'text-[28px] sm:text-[32px]' : 'text-[22px] sm:text-[24px]'}`}>
          {service.title}
        </h3>
        
        <p className={`text-[15px] text-white/50 leading-relaxed ${isBig ? 'max-w-[320px]' : ''}`}>
          {service.description}
        </p>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 mt-10">
         {isBig ? (
           <div className="inline-flex items-center gap-2 text-[14px] font-medium text-white/40 group-hover:text-[#E6B83B] transition-colors duration-500 cursor-pointer">
             Learn more <ArrowRight className="w-4 h-4" />
           </div>
         ) : (
           <div className="w-6 h-[2px] bg-white/10 group-hover:bg-[#E6B83B] transition-colors duration-500 rounded-full" />
         )}
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="relative w-full bg-[#0A0A0A] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: timing.text, ease: easeOut }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center mb-16 sm:mb-20"
        >
          <div className="flex items-center gap-4 text-[11px] sm:text-[12px] uppercase tracking-[0.3em] text-[#E6B83B] font-medium mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#E6B83B]/50" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#E6B83B]" />
            WHAT I DO
            <span className="w-1.5 h-1.5 rotate-45 bg-[#E6B83B]" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-[#E6B83B]/50" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-6">
            Core <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/60 max-w-2xl leading-relaxed">
            End-to-end solutions that combine design thinking<br className="hidden sm:block" /> and development to build meaningful digital experiences.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
