import { motion } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "GenAI Chat Interface Platform",
    description: "Production-grade GenAI chat UI featuring streaming token rendering and sub-200ms interaction latency for 1,000+ concurrent users.",
    highlights: [
      "BFF layer in Node.js/Express with auth, feature flags, API orchestration",
      "A/B testing and safe progressive rollouts with zero-downtime",
      "Built with Redux Toolkit and WebSockets"
    ],
    tags: ["React 18", "TypeScript", "Redux Toolkit", "WebSockets", "Node.js", "Express"],
    link: "#"
  },
  {
    title: "Payment Transaction Dashboard",
    description: "Real-time payment monitoring dashboard consuming Kafka event streams via WebSockets, built for enterprise operations teams.",
    highlights: [
      "Reduced incident detection time by 50%",
      "Live data visualization with robust state management",
      "End-to-end type safety"
    ],
    tags: ["React", "TypeScript", "Kafka", "WebSockets", "Real-time"],
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold">Featured Projects</h3>
          </div>
          <Button variant="outline" className="rounded-full bg-transparent border-white/10 hover:bg-white/5">
            View All on GitHub <Github size={16} className="ml-2" />
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group glass-card rounded-3xl p-8 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <Layers className="text-white" size={28} />
                </div>
                
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{project.title}</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <ul className="space-y-2 mb-8 flex-grow">
                  {project.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start text-sm text-white/70">
                      <span className="text-primary mr-2">›</span>
                      {hl}
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-white/10 mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <a href={project.link} className="inline-flex items-center text-sm font-bold text-white hover:text-primary transition-colors">
                    View Project Details <ExternalLink size={14} className="ml-1.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
