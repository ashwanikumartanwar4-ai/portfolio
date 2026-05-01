import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import loadingVideo from "@/assets/Loading Sccreen.mp4";

const Intro = () => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0); // 0-100

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("introFinished"));
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label="Loading Screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <video
            src={loadingVideo}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => setVisible(false)}
            onTimeUpdate={(e) => {
              const target = e.target as HTMLVideoElement;
              if (target.duration) {
                const pct = Math.round((target.currentTime / target.duration) * 100);
                setProgress(pct);
              }
            }}
            onLoadedMetadata={(e) => {
              (e.target as HTMLVideoElement).playbackRate = 1.0;
            }}
            className="w-full h-full object-cover sm:object-contain"
            />
          </div>

          {/* Timeline overlay */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-[80%] max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/70 mb-3 font-medium text-center w-full">
              Loading Experience
            </div>
            <div className="w-full h-[2px] bg-white/10 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-white transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
