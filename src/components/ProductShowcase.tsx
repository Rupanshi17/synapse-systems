import { motion } from "framer-motion";
import product1 from "@/assets/product-1.png";
import product2 from "@/assets/product-2.png";
import product3 from "@/assets/product-3.png";

const products = [
  {
    name: "AXIS-7 Actuator",
    desc: "High-torque precision actuator with embedded AI feedback control for robotic applications.",
    tag: "MOTION",
    image: product1,
  },
  {
    name: "NEURON-X Processor",
    desc: "Neural processing unit designed for real-time sensor fusion and autonomous decision-making.",
    tag: "INTELLIGENCE",
    image: product2,
  },
  {
    name: "HELIX Sensor Array",
    desc: "Multi-spectrum sensor module with 360° coverage for spatial awareness and object detection.",
    tag: "PERCEPTION",
    image: product3,
  },
];

const HologramImage = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative h-52 flex items-center justify-center my-6 group/holo">
    {/* Base glow platform - ellipse light on "floor" */}
    <div
      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-36 h-3 rounded-full blur-lg animate-glow-pulse"
      style={{ background: "hsl(var(--cyan-glow) / 0.4)" }}
    />
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full"
      style={{ background: "hsl(var(--cyan-glow) / 0.6)" }}
    />

    {/* Vertical light beam from base */}
    <div
      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[1px] h-full opacity-20"
      style={{ background: "linear-gradient(to top, hsl(var(--cyan-glow) / 0.8), transparent 70%)" }}
    />

    {/* Holographic cone / projection field */}
    <div
      className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 opacity-[0.06]"
      style={{
        borderLeft: "80px solid transparent",
        borderRight: "80px solid transparent",
        borderBottom: "180px solid hsl(var(--cyan-glow))",
      }}
    />

    {/* Outer rotating ring - tilted for 3D feel */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute w-48 h-48 rounded-full border border-primary/10"
      style={{ transform: "rotateX(60deg)" }}
    />

    {/* Holographic scanlines */}
    <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none z-20 opacity-20 mix-blend-screen">
      <motion.div
        animate={{ y: ["-100%", "300%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-full h-6"
        style={{
          background: "linear-gradient(180deg, transparent, hsl(var(--cyan-glow) / 0.5), transparent)",
        }}
      />
    </div>

    {/* Horizontal scan lines (static) for CRT/hologram feel */}
    <div
      className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]"
      style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--cyan-glow) / 0.3) 2px, hsl(var(--cyan-glow) / 0.3) 3px)",
      }}
    />

    {/* Main hologram: slow revolve + float + flicker */}
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotateY: [0, 360],
        opacity: [0.82, 1, 0.88, 1, 0.82],
      }}
      transition={{
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        rotateY: { duration: 14, repeat: Infinity, ease: "linear" },
        opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      }}
      className="relative z-10"
      style={{
        perspective: "800px",
        transformStyle: "preserve-3d",
        filter:
          "drop-shadow(0 0 8px hsl(var(--cyan-glow) / 0.7)) drop-shadow(0 0 25px hsl(var(--cyan-glow) / 0.3)) drop-shadow(0 0 50px hsl(var(--cyan-glow) / 0.1))",
      }}
    >
      <img
        src={src}
        alt={alt}
        width={512}
        height={512}
        loading="lazy"
        className="w-40 h-40 object-contain"
        style={{ mixBlendMode: "screen" }}
      />
      {/* Cyan hologram color wash */}
      <div
        className="absolute inset-0 pointer-events-none rounded-lg"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--cyan-glow) / 0.1) 0%, hsl(var(--violet-accent) / 0.06) 50%, hsl(var(--cyan-glow) / 0.08) 100%)",
          mixBlendMode: "color",
        }}
      />
    </motion.div>

    {/* Corner targeting brackets */}
    {[
      "top-2 left-4 border-t border-l",
      "top-2 right-4 border-t border-r",
      "bottom-4 left-4 border-b border-l",
      "bottom-4 right-4 border-b border-r",
    ].map((pos) => (
      <motion.div
        key={pos}
        className={`absolute w-5 h-5 ${pos} border-primary/20`}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
        key={pos}
        className={`absolute w-4 h-4 ${pos} border-primary/30`}
      />
    ))}
  </div>
);

const ProductShowcase = () => {
  return (
    <section id="systems" className="section-padding bg-background relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Core Systems</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Modular Intelligence. Scalable Systems.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Designed for adaptability across robotics, automation, and AI-driven hardware ecosystems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group glass-panel glass-panel-hover rounded-xl p-8 relative overflow-hidden transition-all duration-500 cursor-pointer"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-primary/60 uppercase">{product.tag}</span>

              <HologramImage src={product.image} alt={product.name} />

              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{product.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{product.desc}</p>

              <span className="text-primary text-sm font-heading font-medium group-hover:tracking-wider transition-all duration-300">
                View System →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
