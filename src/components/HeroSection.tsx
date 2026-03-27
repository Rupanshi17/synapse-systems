import { motion } from "framer-motion";
import HeroVideoBackground from "@/components/HeroVideoBackground";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Full-screen animated background */}
      <HeroVideoBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-xs tracking-[0.3em] text-primary mb-6 uppercase"
          >
            Engineering Intelligence Into Motion
          </motion.p>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-foreground mb-6 max-w-4xl">
            Engineering the Future of{" "}
            <span className="text-primary text-glow-cyan">Intelligent</span>{" "}
            Machines
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Precision-built mechatronic systems designed for industries where performance is non-negotiable.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#systems" className="btn-primary-glow px-8 py-3.5 rounded-md text-sm inline-block text-center">
              Explore Systems
            </a>
            <a href="#technology" className="btn-ghost-glow px-8 py-3.5 rounded-md text-sm inline-block text-center">
              View Technology
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
