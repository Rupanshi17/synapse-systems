import { motion } from "framer-motion";
import heroDevice from "@/assets/hero-device.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] animate-grid-flow"
        style={{
          backgroundImage: "linear-gradient(hsl(var(--cyan-glow) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyan-glow) / 0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial opacity-20"
        style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow) / 0.15) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 pt-24">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs tracking-[0.3em] text-primary mb-6 uppercase"
          >
            Engineering Intelligence Into Motion
          </motion.p>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-foreground mb-6">
            Engineering the Future of{" "}
            <span className="text-primary text-glow-cyan">Intelligent</span>{" "}
            Machines
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Precision-built mechatronic systems designed for industries where performance is non-negotiable.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#systems" className="btn-primary-glow px-8 py-3.5 rounded-md text-sm inline-block text-center">
              Explore Systems
            </a>
            <a href="#technology" className="btn-ghost-glow px-8 py-3.5 rounded-md text-sm inline-block text-center">
              View Technology
            </a>
          </div>
        </motion.div>

        {/* Hero device */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="flex-1 relative flex items-center justify-center"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow) / 0.4) 0%, hsl(var(--violet-accent) / 0.2) 50%, transparent 70%)" }}
            />
            <motion.img
              src={heroDevice}
              alt="SYNTRIX Core Mechatronic Device"
              width={1024}
              height={1024}
              className="relative w-[320px] md:w-[450px] lg:w-[520px] drop-shadow-2xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
