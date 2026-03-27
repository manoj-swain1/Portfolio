import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Academic</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold">Education</h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-8 border-l-4 border-l-primary"
        >
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <GraduationCap className="text-primary" size={32} />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">B.Tech, Computer Science</h4>
              <p className="text-lg text-muted-foreground mb-4">Gandhi Institute of Engineering and Technology</p>
              <div className="flex items-center gap-2 text-sm font-medium text-white/80 bg-white/5 inline-flex px-3 py-1.5 rounded-lg border border-white/5">
                <Award size={16} className="text-accent" />
                GPA: 8.2/10
              </div>
            </div>
          </div>
          <div className="text-right shrink-0 self-start md:self-center">
            <span className="text-lg font-bold text-white">May 2015</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
