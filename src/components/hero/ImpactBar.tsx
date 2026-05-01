import { motion } from "framer-motion";
import CountUp from "./CountUp";

const stats = [
  { value: 50, suffix: "+", label: "Projects Completed" },
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 30, suffix: "%", label: "Avg. Conversion Lift" },
  { value: 12, suffix: "+", label: "Industries Served" },
];

const ImpactBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-[min(1100px,calc(100%-3rem))]"
    >
      <div className="glass-panel rounded-2xl px-6 sm:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center md:items-start text-center md:text-left ${
              i > 0 ? "md:border-l md:border-white/10 md:pl-6" : ""
            }`}
          >
            <span className="text-2xl sm:text-3xl font-semibold text-gradient-gold tracking-tight">
              <CountUp end={s.value} suffix={s.suffix} />
            </span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-muted-foreground mt-1">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ImpactBar;
