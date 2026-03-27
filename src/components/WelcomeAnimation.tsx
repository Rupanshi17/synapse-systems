import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomeAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2400),
      setTimeout(() => setPhase(4), 3400),
      setTimeout(() => onComplete(), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background overflow-hidden"
        >
          {/* Animated grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.04 }}
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--cyan-glow) / 0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyan-glow) / 0.4) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Radial pulse */}
          <motion.div
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: [0, 3, 5], opacity: [0.6, 0.2, 0] }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow) / 0.3), transparent 70%)" }}
          />

          {/* Horizontal scan line */}
          <motion.div
            initial={{ top: "-2px" }}
            animate={{ top: "100%" }}
            transition={{ duration: 2.5, ease: "linear", repeat: 1 }}
            className="absolute left-0 right-0 h-px z-20"
            style={{ background: "linear-gradient(90deg, transparent, hsl(var(--cyan-glow) / 0.6), transparent)" }}
          />

          {/* Corner brackets */}
          {[
            "top-12 left-12 border-t-2 border-l-2",
            "top-12 right-12 border-t-2 border-r-2",
            "bottom-12 left-12 border-b-2 border-l-2",
            "bottom-12 right-12 border-b-2 border-r-2",
          ].map((pos, i) => (
            <motion.div
              key={pos}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: phase >= 1 ? 0.4 : 0, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`absolute w-8 h-8 ${pos} border-primary/40`}
            />
          ))}

          {/* Logo reveal */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Ring */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{
                scale: phase >= 1 ? 1 : 0,
                rotate: phase >= 1 ? 0 : -180,
                opacity: phase >= 1 ? 1 : 0,
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-24 h-24 rounded-full border-2 border-primary/40 flex items-center justify-center mb-8"
              style={{ boxShadow: "0 0 40px hsl(var(--cyan-glow) / 0.3), inset 0 0 20px hsl(var(--cyan-glow) / 0.1)" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: phase >= 1 ? 1 : 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-3 h-3 rounded-full bg-primary"
                style={{ boxShadow: "0 0 20px hsl(var(--cyan-glow) / 0.8)" }}
              />
            </motion.div>

            {/* Brand name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="font-heading text-4xl md:text-6xl font-bold tracking-[0.2em] text-foreground">
                SYNTRIX
                <span className="text-primary">.</span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{
                opacity: phase >= 3 ? 1 : 0,
                letterSpacing: phase >= 3 ? "0.3em" : "0.5em",
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-mono text-[10px] md:text-xs text-primary/70 mt-4 uppercase"
            >
              Engineering Intelligence Into Motion
            </motion.p>

            {/* Loading bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: phase >= 1 ? "120px" : 0 }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="h-px mt-8 bg-gradient-to-r from-transparent via-primary to-transparent"
            />
          </div>

          {/* Floating particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000) - 500,
                y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800) - 400,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
                y: [0, -100],
              }}
              transition={{
                duration: 3,
                delay: 0.5 + i * 0.15,
                ease: "easeOut",
              }}
              className="absolute w-1 h-1 rounded-full bg-primary/60"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeAnimation;
