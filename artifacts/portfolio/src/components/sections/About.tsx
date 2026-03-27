import { motion } from "framer-motion";
import { Code2, Cpu, Globe, LayoutTemplate } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <LayoutTemplate className="text-primary" size={24} />,
      title: "Design Systems",
      desc: "Architected component libraries with Storybook adopted by multiple squads."
    },
    {
      icon: <Cpu className="text-accent" size={24} />,
      title: "GenAI Integration",
      desc: "Built AI-assisted tooling cutting review times and increasing coverage."
    },
    {
      icon: <Code2 className="text-[#00e5ff]" size={24} />,
      title: "Performance Optimization",
      desc: "Improved React load times by 40% for platforms serving 5000+ users."
    },
    {
      icon: <Globe className="text-[#a166ff]" size={24} />,
      title: "Global Scale",
      desc: "Delivered scalable enterprise compliance and trading platforms."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Proven Track Record</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I specialize in leading engineering squads, architecting scalable component libraries, and shipping cutting-edge products with outstanding UX and performance at global scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{item.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
