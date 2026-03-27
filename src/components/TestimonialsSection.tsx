import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "SYNTRIX systems reduced our calibration time by 80%. The precision is unmatched in the industry.",
    author: "Dr. Elena Voss",
    role: "CTO, Quantum Robotics",
  },
  {
    quote: "Their modular approach lets us scale from prototype to production without re-engineering. Game changer.",
    author: "Marcus Chen",
    role: "VP Engineering, NovaDyne",
  },
  {
    quote: "The AI-driven control loop adapts in real time. We've never seen anything like it at this price point.",
    author: "Aria Patel",
    role: "Lead Researcher, MIT AeroLab",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Testimonials</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Trusted by Innovators
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel rounded-xl p-8 relative group"
            >
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: "inset 0 0 30px hsl(var(--cyan-glow) / 0.05), 0 0 20px hsl(var(--cyan-glow) / 0.05)" }}
              />
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 relative z-10">"{t.quote}"</p>
              <div className="relative z-10">
                <p className="font-heading text-sm font-semibold text-foreground">{t.author}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-ghost-glow px-8 py-3 rounded-md text-sm inline-block">
            Partner With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
