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
    {/* Base glow platform */}
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-2 rounded-full blur-md animate-glow-pulse"
      style={{ background: "hsl(var(--cyan-glow) / 0.5)" }}
    />

    {/* Outer rotating ring */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      className="absolute w-44 h-44 rounded-full border border-primary/10"
    />

    {/* Inner counter-rotating ring */}
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute w-36 h-36 rounded-full border border-accent/10 border-dashed"
    />

    {/* Holographic scanline overlay */}
    <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none z-20 opacity-30 mix-blend-screen">
      <motion.div
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="w-full h-8"
        style={{
          background:
            "linear-gradient(180deg, transparent, hsl(var(--cyan-glow) / 0.4), transparent)",
        }}
      />
    </div>

    {/* Holographic flicker + float */}
    <motion.div
      animate={{
        y: [0, -8, 0],
        opacity: [0.85, 1, 0.9, 1, 0.85],
        rotateY: [0, 8, -8, 0],
      }}
      transition={{
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
        rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
      className="relative z-10"
      style={{ filter: "drop-shadow(0 0 12px hsl(var(--cyan-glow) / 0.6)) drop-shadow(0 0 30px hsl(var(--cyan-glow) / 0.25))" }}
    >
      <img
        src={src}
        alt={alt}
        width={512}
        height={512}
        loading="lazy"
        className="w-36 h-36 object-contain"
        style={{
          mixBlendMode: "screen",
        }}
      />
      {/* Cyan hologram tint overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-lg"
        style={{
          background: "linear-gradient(180deg, hsl(var(--cyan-glow) / 0.08) 0%, hsl(var(--violet-accent) / 0.06) 100%)",
          mixBlendMode: "overlay",
        }}
      />
    </motion.div>

    {/* Corner brackets */}
    {[
      "top-2 left-6 border-t border-l",
      "top-2 right-6 border-t border-r",
      "bottom-2 left-6 border-b border-l",
      "bottom-2 right-6 border-b border-r",
    ].map((pos) => (
      <div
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
