import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Neural network background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] opacity-20"
          style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow) / 0.2) 0%, hsl(var(--violet-accent) / 0.1) 40%, transparent 70%)" }}
        />
        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Build the Future With Us
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Collaborate with a team redefining intelligent hardware systems.
        </p>
        <a href="#contact" className="btn-primary-glow px-10 py-4 rounded-md text-base inline-block">
          Start a Project
        </a>
      </motion.div>
    </section>
  );
};

export default CTASection;
