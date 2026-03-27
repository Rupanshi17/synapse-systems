import { motion } from "framer-motion";
import { Cpu, Radio, Gauge, Zap } from "lucide-react";

const techLayers = [
  {
    icon: Cpu,
    title: "AI Layer",
    desc: "Deep learning models for real-time decision making and adaptive control systems.",
    color: "var(--violet-accent)",
  },
  {
    icon: Gauge,
    title: "Control Systems",
    desc: "PID and model-predictive controllers with sub-millisecond response loops.",
    color: "var(--cyan-glow)",
  },
  {
    icon: Radio,
    title: "Sensor Fusion",
    desc: "Multi-modal sensor integration combining lidar, vision, and proprioceptive data.",
    color: "var(--violet-accent)",
  },
  {
    icon: Zap,
    title: "Actuators",
    desc: "Brushless DC motors and piezoelectric systems for nanometer-precision movement.",
    color: "var(--cyan-glow)",
  },
];

const TechnologySection = () => {
  return (
    <section id="technology" className="section-padding bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--violet-accent) / 0.3) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Architecture</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Where Hardware Meets Intelligence
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Integrated systems combining mechanical precision, embedded systems, and AI-driven control.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techLayers.map((layer, i) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-panel glass-panel-hover rounded-xl p-8 text-center group transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center mx-auto mb-6 group-hover:glow-cyan transition-all duration-500">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{layer.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{layer.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Connection lines visualization */}
        <div className="hidden lg:flex justify-center mt-12">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px w-full max-w-3xl"
            style={{ background: "linear-gradient(90deg, transparent, hsl(var(--cyan-glow) / 0.5), hsl(var(--violet-accent) / 0.5), transparent)" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <a href="#" className="btn-ghost-glow px-8 py-3 rounded-md text-sm inline-block">
            Explore Architecture
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologySection;
