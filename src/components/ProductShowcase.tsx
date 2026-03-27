import { motion } from "framer-motion";
import HologramScene from "@/components/Hologram3D";

const products = [
  {
    name: "AXIS-7 Actuator",
    desc: "High-torque precision actuator with embedded AI feedback control for robotic applications.",
    tag: "MOTION",
    model: "actuator" as const,
  },
  {
    name: "NEURON-X Processor",
    desc: "Neural processing unit designed for real-time sensor fusion and autonomous decision-making.",
    tag: "INTELLIGENCE",
    model: "processor" as const,
  },
  {
    name: "HELIX Sensor Array",
    desc: "Multi-spectrum sensor module with 360° coverage for spatial awareness and object detection.",
    tag: "PERCEPTION",
    model: "sensor" as const,
  },
];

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

              <div className="my-4">
                <HologramScene model={product.model} />
              </div>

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
