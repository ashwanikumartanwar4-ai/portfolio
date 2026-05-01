import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Mail, Dribbble, Menu, X } from "lucide-react";
import resumePdf from "@/assets/Ashwani Tanwar (1).pdf";

const navItems = ["Projects", "Skills", "Services", "About", "Experience"];

const Navbar = () => {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 glass-nav border-x-0 border-t-0"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16 py-3 flex items-center justify-between">
          <div className="flex-1">
            <a href="#" className="font-bold tracking-tighter text-[22px] sm:text-[28px] whitespace-nowrap inline-flex items-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <motion.span
                animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
                transition={{ duration: 10, ease: "linear", repeat: Infinity }}
                className="bg-[linear-gradient(to_right,#E6B83B,#FFF5D6,#E6B83B)] bg-[length:200%_auto] text-transparent bg-clip-text drop-shadow-[0_0_12px_rgba(230,184,59,0.4)]"
              >
                Ashwani Tanwar
              </motion.span>
            </a>
          </div>

          <ul className="hidden lg:flex items-center justify-center gap-2">
            {navItems.map((item) => (
              <li 
                key={item} 
                className="relative"
                onMouseEnter={() => setHoveredNav(item)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                {hoveredNav === item && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/[0.08] rounded-full z-0"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <a
                  href={`#${item.toLowerCase()}`}
                  className={`relative z-10 px-4 py-1.5 text-[13px] font-medium transition-colors rounded-full block ${
                    hoveredNav === item ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 flex-1 justify-end">
            <div className="hidden lg:flex items-center gap-1 mr-2">
              <a href="https://www.linkedin.com/in/ashwanitanwar05/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="relative group p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full">
                <div className="absolute inset-0 bg-white/[0.08] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Linkedin className="w-4 h-4 relative z-10" />
              </a>
              <a href="mailto:ashwanitanwar000@gmail.com" aria-label="Email" className="relative group p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full">
                <div className="absolute inset-0 bg-white/[0.08] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Mail className="w-4 h-4 relative z-10" />
              </a>
              <a href="https://www.behance.net/ashwanitanwar1" target="_blank" rel="noreferrer" aria-label="Behance" className="relative group p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full">
                <div className="absolute inset-0 bg-white/[0.08] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Dribbble className="w-4 h-4 relative z-10" />
              </a>
            </div>
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex group relative items-center justify-center px-5 py-1.5 text-[13px] font-medium text-primary-foreground transition-all duration-300 rounded-full whitespace-nowrap overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-gold transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: "inset 0 0 12px rgba(255,255,255,0.4)" }} />
              <span className="relative z-10">Resume</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 glass-nav border-x-0 border-t-0 lg:hidden"
          >
            <div className="mx-auto max-w-[1280px] px-6 py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/[0.08]"
                >
                  {item}
                </a>
              ))}
              <div className="border-t border-white/[0.1] my-2 pt-2 flex flex-col gap-3">
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group relative inline-flex items-center justify-center px-5 py-2 text-[13px] font-medium text-primary-foreground transition-all duration-300 rounded-full whitespace-nowrap overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-gold transition-transform duration-500 group-hover:scale-105" />
                  <span className="relative z-10">Resume</span>
                </a>
                <div className="flex items-center gap-2 justify-center">
                  <a href="https://www.linkedin.com/in/ashwanitanwar05/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="relative group p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full">
                    <div className="absolute inset-0 bg-white/[0.08] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Linkedin className="w-4 h-4 relative z-10" />
                  </a>
                  <a href="mailto:ashwanitanwar000@gmail.com" aria-label="Email" className="relative group p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full">
                    <div className="absolute inset-0 bg-white/[0.08] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Mail className="w-4 h-4 relative z-10" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
