import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TILE_COUNT = 8;
const RADIUS = 320;

interface RingTile {
  type: "text" | "image";
  label: string;
  sublabel?: string;
  imageSrc?: string;
}

const tiles: RingTile[] = [
  { type: "text", label: "AXIS-7", sublabel: "Precision Actuator" },
  { type: "image", label: "Robotics", imageSrc: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop" },
  { type: "text", label: "NEURON-X", sublabel: "Neural Processor" },
  { type: "image", label: "Automation", imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop" },
  { type: "text", label: "HELIX", sublabel: "Sensor Array" },
  { type: "image", label: "Manufacturing", imageSrc: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop" },
  { type: "text", label: "SYNTRIX", sublabel: "Integrated Systems" },
  { type: "image", label: "Innovation", imageSrc: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400&h=300&fit=crop" },
];

const Ring3DCarousel = () => {
  const [rotation, setRotation] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const angleStep = 360 / TILE_COUNT;

  const rotate = useCallback(
    (dir: 1 | -1) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setRotation((prev) => prev + dir * angleStep);
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating, angleStep]
  );

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background accents */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow)), transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">
            Interactive Showcase
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Explore Our <span className="text-primary text-glow-cyan">Ecosystem</span>
          </h2>
        </motion.div>

        {/* 3D Ring */}
        <div className="relative flex items-center justify-center" style={{ height: "500px", perspective: "1200px" }}>
          <motion.div
            animate={{ rotateY: rotation }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
            style={{
              width: "200px",
              height: "260px",
              transformStyle: "preserve-3d",
            }}
          >
            {tiles.map((tile, i) => {
              const angle = i * angleStep;
              return (
                <div
                  key={i}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="w-[200px] h-[260px] glass-panel rounded-xl overflow-hidden relative group border border-primary/10 hover:border-primary/30 transition-all duration-500">
                    {/* Glow effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ boxShadow: "inset 0 0 40px hsl(var(--cyan-glow) / 0.1)" }}
                    />

                    {tile.type === "image" ? (
                      <>
                        <img
                          src={tile.imageSrc}
                          alt={tile.label}
                          className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-primary/60 uppercase mb-1">
                            Showcase
                          </p>
                          <p className="font-heading text-sm font-semibold text-foreground">
                            {tile.label}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                        {/* Decorative ring */}
                        <div
                          className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mb-4"
                          style={{ boxShadow: "0 0 20px hsl(var(--cyan-glow) / 0.2)" }}
                        >
                          <div className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-foreground tracking-wider mb-1">
                          {tile.label}
                        </h3>
                        <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                          {tile.sublabel}
                        </p>
                        {/* Bottom accent line */}
                        <div className="w-8 h-px bg-primary/30 mt-4" />
                      </div>
                    )}

                    {/* Corner brackets */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-primary/20" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-primary/20" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-primary/20" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-primary/20" />
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Navigation arrows */}
          <button
            onClick={() => rotate(-1)}
            className="absolute left-4 md:left-16 top-1/2 -translate-y-1/2 z-20 glass-panel rounded-full w-12 h-12 flex items-center justify-center border border-primary/20 hover:border-primary/50 hover:glow-cyan transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          <button
            onClick={() => rotate(1)}
            className="absolute right-4 md:right-16 top-1/2 -translate-y-1/2 z-20 glass-panel rounded-full w-12 h-12 flex items-center justify-center border border-primary/20 hover:border-primary/50 hover:glow-cyan transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>

          {/* Base platform */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div
              className="w-[400px] h-[2px] rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(var(--cyan-glow) / 0.4), transparent)",
                boxShadow: "0 0 30px hsl(var(--cyan-glow) / 0.2)",
              }}
            />
            <div
              className="w-[200px] h-[60px] mx-auto -mt-1 opacity-20"
              style={{
                background: "radial-gradient(ellipse, hsl(var(--cyan-glow) / 0.5), transparent 70%)",
              }}
            />
          </div>

          {/* Indicator dots */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
            {tiles.map((_, i) => {
              const currentIndex = ((Math.round(-rotation / angleStep) % TILE_COUNT) + TILE_COUNT) % TILE_COUNT;
              return (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    i === currentIndex ? "bg-primary scale-125" : "bg-muted-foreground/30"
                  }`}
                  style={i === currentIndex ? { boxShadow: "0 0 8px hsl(var(--cyan-glow) / 0.6)" } : {}}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ring3DCarousel;
