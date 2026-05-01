import { motion } from "framer-motion";
import { ArrowRight, Mail, Linkedin, MapPin, Phone } from "lucide-react";
import ctaDesk from "@/assets/cta-desk.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const infoItems = [
  { icon: Phone, label: "Phone", value: "7976121794", href: "tel:+917976121794" },
  { icon: Mail, label: "Email", value: "ashwanitanwar000@gmail.com", href: "mailto:ashwanitanwar000@gmail.com" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ashwanitanwar05",
    href: "https://www.linkedin.com/in/ashwanitanwar05/",
    target: "_blank",
    rel: "noreferrer",
  },
];

const CTA = () => {
  return (
    <section id="contact" className="relative w-full py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-[28px] overflow-hidden"
        style={{
          background:
            "radial-gradient(120% 80% at 0% 0%, rgba(230,184,59,0.12), transparent 55%), radial-gradient(100% 80% at 100% 100%, rgba(230,184,59,0.08), transparent 60%), #0F1115",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 30px 80px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Top light streak */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-[60%]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(224,216,204,0.6), transparent)",
            boxShadow: "0 0 24px rgba(230,184,59,0.5)",
          }}
        />
        {/* Bottom light streak */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-[40%]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(230,184,59,0.5), transparent)",
          }}
        />
        {/* Grain */}
        <div className="grain-overlay" />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 p-8 sm:p-12 lg:p-14">
          {/* LEFT */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={0}
              className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase text-primary"
              style={{ border: "1px solid rgba(230,184,59,0.4)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" style={{ boxShadow: "0 0 8px rgba(230,184,59,0.8)" }} />
              Let's Work Together
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={1}
              className="mt-6 text-[40px] sm:text-5xl lg:text-[58px] leading-[1.05] font-semibold tracking-tight"
            >
              <span className="text-foreground">Have a project in mind?</span>
              <br />
              <span className="text-gradient-gold">Let's build something impactful.</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={2}
              className="mt-6 text-base sm:text-lg text-foreground/65 max-w-lg leading-relaxed"
            >
              I'm always open to discussing new opportunities, exciting projects, or creative ideas.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={3}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="mailto:ashwanitanwar000@gmail.com"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:scale-[1.04] hover:brightness-90"
                style={{ boxShadow: "var(--glow-gold)" }}
              >
                Let's Talk
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-foreground border border-white/15 hover:border-white/30 hover:bg-white/[0.04] transition-all duration-300 hover:scale-[1.03]"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl overflow-hidden min-h-[320px] lg:min-h-[460px]"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <motion.img
              src={ctaDesk}
              alt="Cinematic desk setup with laptop displaying Let's create something great together"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Vignette */}
            <div
              className="absolute inset-0"
              style={{ background: "var(--gradient-vignette)" }}
            />
          </motion.div>
        </div>

        {/* Divider */}
        <div className="relative px-8 sm:px-12 lg:px-14">
          <div className="h-px w-full bg-white/[0.08]" />
        </div>

        {/* Info row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 px-8 sm:px-12 lg:px-14 py-8"
        >
          {infoItems.map((item, i) => {
            const Icon = item.icon;
            const isLink = Boolean(item.href);
            const Container = isLink ? motion.a : motion.div;
            return (
              <Container
                key={item.label}
                href={item.href}
                target={item.target}
                rel={item.rel}
                whileHover={isLink ? { y: -3, scale: 1.01 } : undefined}
                whileTap={isLink ? { scale: 0.99 } : undefined}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center gap-4 transition-colors ${
                  i > 0 ? "sm:pl-8 sm:border-l sm:border-white/[0.06]" : ""
                } ${isLink ? "group hover:text-primary cursor-pointer" : ""}`}
              >
                <div
                  className="flex items-center justify-center h-11 w-11 rounded-full shrink-0"
                  style={{ border: "1px solid rgba(230,184,59,0.35)" }}
                >
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-foreground text-sm font-medium">{item.label}</div>
                  <div className={`text-foreground/55 text-sm truncate ${isLink ? "group-hover:text-foreground" : ""}`}>
                    {item.value}
                  </div>
                </div>
              </Container>
            );
          })}
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
