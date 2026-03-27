import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-card/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Get In Touch</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold">Let's Work Together</h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl h-full flex flex-col justify-center gap-8">
              <h4 className="text-2xl font-bold text-white mb-2">Contact Information</h4>
              <p className="text-muted-foreground mb-4">
                Currently open for new opportunities. Feel free to drop a message or reach out via email.
              </p>
              
              <div className="space-y-6">
                <a href="mailto:manojswain08@outlook.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-0.5">Email</p>
                    <p className="text-white font-medium">manojswain08@outlook.com</p>
                  </div>
                </a>
                
                <a href="tel:+6580225294" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-0.5">Phone</p>
                    <p className="text-white font-medium">+65-80225294</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-0.5">Location</p>
                    <p className="text-white font-medium">Singapore</p>
                  </div>
                </div>

                <a href="https://linkedin.com/in/manoj-kumar-swain" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 group-hover:text-[#0077b5] transition-all">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-0.5">LinkedIn</p>
                    <p className="text-white font-medium">manoj-kumar-swain</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Your Name</label>
                  <Input 
                    required 
                    placeholder="John Doe" 
                    className="bg-background/50 border-white/10 h-12 focus-visible:ring-primary/50 text-white placeholder:text-white/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Email Address</label>
                  <Input 
                    required 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-background/50 border-white/10 h-12 focus-visible:ring-primary/50 text-white placeholder:text-white/30"
                  />
                </div>
              </div>
              <div className="space-y-2 mb-8">
                <label className="text-sm font-medium text-white/80">Message</label>
                <Textarea 
                  required 
                  placeholder="How can I help you?" 
                  className="min-h-[160px] bg-background/50 border-white/10 focus-visible:ring-primary/50 text-white placeholder:text-white/30 resize-none"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="w-full h-14 rounded-xl font-bold text-base bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send size={18} className="ml-2" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
