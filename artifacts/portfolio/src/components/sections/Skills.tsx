import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["React", "TypeScript", "Redux Toolkit", "Zustand", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Storybook", "Figma"],
    color: "from-blue-500/20 to-blue-500/5 text-blue-400 border-blue-500/20"
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Java 21", "Spring Boot", "Python", "REST", "GraphQL", "WebSockets"],
    color: "from-green-500/20 to-green-500/5 text-green-400 border-green-500/20"
  },
  {
    title: "Auth & Security",
    skills: ["OAuth 2.0", "Microsoft Entra ID", "JWT"],
    color: "from-purple-500/20 to-purple-500/5 text-purple-400 border-purple-500/20"
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Oracle"],
    color: "from-pink-500/20 to-pink-500/5 text-pink-400 border-pink-500/20"
  },
  {
    title: "DevOps & Observability",
    skills: ["GitHub Actions", "Azure DevOps", "Docker", "Kubernetes", "OpenTelemetry", "Datadog", "Grafana", "Splunk"],
    color: "from-orange-500/20 to-orange-500/5 text-orange-400 border-orange-500/20"
  },
  {
    title: "Testing & Quality",
    skills: ["Jest", "React Testing Library", "JUnit", "Mockito", "SonarQube", "TDD/BDD"],
    color: "from-teal-500/20 to-teal-500/5 text-teal-400 border-teal-500/20"
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold">Technical Arsenal</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl"
            >
              <h4 className="text-lg font-bold text-white mb-6">{category.title}</h4>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map(skill => (
                  <Badge 
                    key={skill} 
                    variant="outline" 
                    className={`bg-gradient-to-r ${category.color} px-3 py-1.5 text-sm font-medium hover:scale-105 transition-transform cursor-default`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
