import { motion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Lead Full Stack Engineer",
    company: "UBS (via EPAM)",
    location: "Singapore",
    period: "Jun 2022 - Present",
    achievements: [
      "Improved React page load times by 40% (code-splitting, memoization, lazy loading) for 5,000+ daily users.",
      "Architected React design system with Storybook adopted by 8 engineering squads, reducing UI inconsistencies by 70%.",
      "Built AI-assisted GenAI integration layer (OpenAI APIs, React frontend, Node.js BFF), cutting code review time by 60%, test coverage from 30% to 85%.",
      "Designed OAuth2 auth flows with Microsoft Entra ID, reducing unauthorized access by 80%.",
      "Led squad of 8 engineers through Agile sprints.",
      "Automated CI/CD with Azure DevOps, OpenTelemetry, reducing deployment failures by 30%."
    ]
  },
  {
    role: "Software Engineer – Full Stack",
    company: "ION Trading",
    location: "Pune, India",
    period: "Mar 2019 - Jun 2022",
    achievements: [
      "Delivered 6 production Angular web apps for SOFTMAR, improving task completion by 45%.",
      "Improved frontend build from 2 hours to 15 minutes (Webpack optimization, Jenkins CI/CD).",
      "Designed REST APIs and Kafka event streams for real-time dashboards, 99.9% data consistency."
    ]
  },
  {
    role: "Software Engineer (Analyst)",
    company: "TIAA",
    location: "Pune, India",
    period: "Feb 2018 - Mar 2019",
    achievements: [
      "Built real-time customer engagement platform handling 500+ daily interactions.",
      "Reduced resolution time from 45 to 20 minutes via UX redesign.",
      "Integrated OAuth2/SSO, reducing unauthorized access by 80%."
    ]
  },
  {
    role: "Systems Engineer",
    company: "Tata Consultancy Services",
    location: "Pune, India",
    period: "Jun 2015 - Jan 2018",
    achievements: [
      "Developed enterprise compliance platform with Java/Angular serving 300,000+ internal users.",
      "100% automated rights allocation, cutting manual compliance checks by 60%."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-card/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Career</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold">Professional Experience</h3>
        </motion.div>

        <div className="relative border-l border-white/10 ml-3 md:ml-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="mb-12 ml-8 md:ml-12 relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors duration-300 shadow-[0_0_10px_rgba(0,85,255,0.5)]" />
              
              <div className="glass-card rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-xl md:text-2xl font-bold text-white mb-1">{exp.role}</h4>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-medium">
                      <span className="flex items-center gap-1.5">
                        <Building2 size={16} className="text-white/60" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-white/60" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 shrink-0 text-sm font-semibold text-primary">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start text-muted-foreground">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                      <span className="leading-relaxed text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
