import { useState } from "react";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="section-padding bg-background relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">Contact</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Let's Build Together
          </h2>
          <p className="text-muted-foreground">
            Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-panel rounded-xl p-8 md:p-12 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-heading text-muted-foreground mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 focus:shadow-[0_0_20px_hsl(var(--cyan-glow)/0.1)] outline-none transition-all duration-300"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-heading text-muted-foreground mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-transparent border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 focus:shadow-[0_0_20px_hsl(var(--cyan-glow)/0.1)] outline-none transition-all duration-300"
                placeholder="Company name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-heading text-muted-foreground mb-2">Project Type</label>
            <select
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              className="w-full bg-transparent border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all duration-300 appearance-none"
            >
              <option value="" className="bg-card">Select project type</option>
              <option value="robotics" className="bg-card">Robotics</option>
              <option value="automation" className="bg-card">Industrial Automation</option>
              <option value="autonomous" className="bg-card">Autonomous Systems</option>
              <option value="aerospace" className="bg-card">Aerospace</option>
              <option value="custom" className="bg-card">Custom Solution</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-heading text-muted-foreground mb-2">Message</label>
            <textarea
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 focus:shadow-[0_0_20px_hsl(var(--cyan-glow)/0.1)] outline-none transition-all duration-300 resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          <button
            type="submit"
            className="btn-primary-glow px-10 py-3.5 rounded-md text-sm w-full md:w-auto"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
