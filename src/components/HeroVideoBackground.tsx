import { motion } from "framer-motion";

/**
 * Ultra-premium animated background that simulates a tech/holographic video
 * using pure CSS animations — no actual video file needed.
 */
const HeroVideoBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      {/* Animated grid */}
      <motion.div
        animate={{ backgroundPosition: ["0px 0px", "50px 50px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--cyan-glow) / 0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyan-glow) / 0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Perspective grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[60%] opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--cyan-glow) / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyan-glow) / 0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center bottom",
        }}
      />

      {/* Large cyan orb */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 30, 0],
          scale: [1, 1.3, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full opacity-[0.08]"
        style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow)), transparent 70%)" }}
      />

      {/* Violet orb */}
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 50, -60, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, hsl(var(--violet-accent)), transparent 70%)" }}
      />

      {/* Horizontal scan lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--cyan-glow) / 0.15) 2px, hsl(var(--cyan-glow) / 0.15) 3px)",
        }}
      />

      {/* Moving light beam */}
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
        className="absolute top-0 w-[2px] h-full opacity-[0.15]"
        style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--cyan-glow) / 0.6), transparent)" }}
      />

      {/* Floating hexagons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0.03, 0.08, 0.03],
            rotate: [0, 60],
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
          className="absolute border border-primary/10"
          style={{
            width: `${60 + i * 30}px`,
            height: `${60 + i * 30}px`,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        />
      ))}

      {/* Top fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
    </div>
  );
};

export default HeroVideoBackground;
