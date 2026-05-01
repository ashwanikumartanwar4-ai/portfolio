import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Linkedin, Mail, Heart, Sparkles } from "lucide-react";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

const services = [
  { label: "UI/UX Design", href: "#" },
  { label: "Product Design", href: "#" },
  { label: "Web Development", href: "#" },
  { label: "Design Systems", href: "#" },
  { label: "Prototyping", href: "#" },
];

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full bg-[#0A0A0C] overflow-hidden text-foreground pb-8"
    >
      
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16 pt-16">

        {/* --- GLOWING SEPARATOR --- */}
        <div className="relative w-full h-[1px] mb-20 flex justify-center items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute w-[40%] h-[1px] bg-gradient-to-r from-transparent via-[#E6B83B]/60 to-transparent" />
          {/* Glowing dot in center */}
          <div className="absolute w-2 h-1 bg-[#FFF5D6] rounded-full shadow-[0_0_20px_5px_rgba(230,184,59,0.8)]" />
        </div>

        {/* --- MAIN FOOTER GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Left: Logo & Info */}
          <div className="md:col-span-4 flex flex-col">
            <div className="w-20 h-20 mb-4 relative">
              <img src="/logo.png" alt="Ashwani Tanwar" className="w-full h-full object-contain" />
            </div>
            
            <h3 className="text-white text-xl sm:text-2xl font-serif tracking-tight mb-4">
              Ashwani Tanwar
            </h3>
            
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-8">
              Designing intuitive digital experiences with clarity and purpose.
            </p>

            <div className="flex items-center gap-2">
              <div className="h-[2px] w-8 bg-[#AA895F]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#AA895F]" />
            </div>
          </div>

          {/* Center Left: Navigation */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-[#AA895F] text-[10px] font-mono uppercase tracking-[0.2em] font-semibold mb-6">
              Navigation
            </h4>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="group flex items-center justify-between text-white/70 hover:text-white transition-colors text-sm">
                  {link.label}
                  <ArrowRight className="w-4 h-4 text-[#AA895F] opacity-50 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>

          {/* Center Right: Services */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-[#AA895F] text-[10px] font-mono uppercase tracking-[0.2em] font-semibold mb-6">
              Services
            </h4>
            <div className="flex flex-col gap-4">
              {services.map((link) => (
                <a key={link.label} href={link.href} className="group flex items-center justify-between text-white/70 hover:text-white transition-colors text-sm">
                  {link.label}
                  <ArrowRight className="w-4 h-4 text-[#AA895F] opacity-50 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Let's Connect */}
          <div className="md:col-span-2 flex flex-col">
            <h4 className="text-[#AA895F] text-[10px] font-mono uppercase tracking-[0.2em] font-semibold mb-6">
              Let's Connect
            </h4>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Let's connect and create something exceptional.
            </p>
            
            <div className="flex items-center gap-3">
              <motion.a href="https://www.linkedin.com/in/ashwanitanwar05/" target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className="flex items-center justify-center w-10 h-10 rounded-full border border-[#AA895F]/30 hover:border-[#AA895F] hover:bg-[#AA895F]/10 transition-all text-[#AA895F]">
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a href="https://www.behance.net/ashwanitanwar1" target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className="flex items-center justify-center w-10 h-10 rounded-full border border-[#AA895F]/30 hover:border-[#AA895F] hover:bg-[#AA895F]/10 transition-all text-[#AA895F] font-bold text-sm">
                Bē
              </motion.a>
              <motion.a href="mailto:ashwanitanwar000@gmail.com" whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className="flex items-center justify-center w-10 h-10 rounded-full border border-[#AA895F]/30 hover:border-[#AA895F] hover:bg-[#AA895F]/10 transition-all text-[#AA895F]">
                <Mail className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="border-t border-white/5 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-white/40">
          
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
            <span>© 2026 Ashwani Tanwar</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 text-white/60">
            <Sparkles className="w-4 h-4 text-[#AA895F]" />
            Good design is obvious. Great design is transparent.
          </div>

          <div className="flex flex-col items-center lg:items-end text-center lg:text-right gap-1">
            <span>Designed & Developed</span>
            <span className="flex items-center gap-1">
              by <span className="text-[#AA895F]">Ashwani</span> <Heart className="w-3 h-3 text-[#AA895F] fill-[#AA895F]" />
            </span>
          </div>

        </div>

      </div>
    </motion.footer>
  );
};

export default Footer;
