import { motion } from "framer-motion";
import { Bot, Factory, Navigation, Rocket } from "lucide-react";

const useCases = [
  { icon: Bot, title: "Robotics", desc: "Autonomous systems with adaptive locomotion and manipulation." },
  { icon: Factory, title: "Smart Manufacturing", desc: "Precision automation for Industry 4.0 production lines." },
  { icon: Navigation, title: "Autonomous Systems", desc: "Self-navigating vehicles and drones with intelligent pathfinding." },
  { icon: Rocket, title: "Aerospace Prototyping", desc: "Ultra-reliable components for mission-critical flight systems." },
];

const UseCasesSection = () => {
  return (
    <section id="applications" className="section-padding bg-background relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Applications</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Built for Advanced Applications
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass-panel glass-panel-hover rounded-xl p-10 flex items-start gap-6 cursor-pointer transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-lg glass-panel flex items-center justify-center shrink-0 group-hover:glow-cyan transition-all duration-500">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{uc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{uc.desc}</p>
                  <span className="text-primary text-sm font-heading font-medium group-hover:tracking-wider transition-all duration-300">
                    See Applications →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
