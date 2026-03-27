import { motion } from "framer-motion";
import CountUp from "react-countup";
import { ArrowRight, Download, TerminalSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function Hero() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Downloading Resume",
      description: "Manoj_Kumar_Swain_Resume.pdf is starting to download.",
    });
  };

  const stats = [
    { value: 11, label: "Years Experience", suffix: "+" },
    { value: 5000, label: "Daily Users Reached", suffix: "+" },
    { value: 40, label: "Performance Gains", suffix: "%" },
    { value: 8, label: "Squads Led", suffix: "" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Abstract Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <TerminalSquare size={14} className="text-primary" />
              <span className="text-xs font-medium tracking-wide text-white/80">Available for new opportunities</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                Senior <br />
                <span className="text-gradient-primary">Full-Stack</span> <br />
                Engineer
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl font-light leading-relaxed">
                I'm <span className="text-white font-medium">Manoj Kumar Swain</span>. Based in Singapore, crafting enterprise-grade applications, architecting design systems, and shipping GenAI products.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                className="rounded-full bg-white text-black hover:bg-white/90 font-semibold px-8 h-14 group transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                View My Work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={handleDownload}
                variant="outline" 
                size="lg" 
                className="rounded-full bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20 font-medium px-8 h-14"
              >
                Download Resume
                <Download size={18} className="ml-2" />
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex justify-center relative"
          >
            <div className="relative w-80 h-80 xl:w-96 xl:h-96">
              <div className="absolute inset-0 rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]" />
              <img 
                src={`${import.meta.env.BASE_URL}images/avatar.png`} 
                alt="Manoj Kumar Swain"
                className="absolute inset-8 w-[calc(100%-64px)] h-[calc(100%-64px)] object-cover rounded-full shadow-2xl shadow-primary/20 z-10"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-24"
        >
          {stats.map((stat, index) => (
            <div key={index} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="font-display font-bold text-4xl text-white mb-2">
                <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                <span className="text-primary">{stat.suffix}</span>
              </h3>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
