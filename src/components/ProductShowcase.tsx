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
              {/* Tag */}
              <span className="font-mono text-[10px] tracking-[0.3em] text-primary/60 uppercase">{product.tag}</span>

              {/* Image */}
              <div className="relative h-48 flex items-center justify-center my-6">
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"
                  style={{ background: "radial-gradient(circle, hsl(var(--cyan-glow) / 0.4) 0%, transparent 70%)" }}
                />
                <motion.img
                  src={product.image}
                  alt={product.name}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="w-40 h-40 object-contain relative z-10 group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Text */}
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
