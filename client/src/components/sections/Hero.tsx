import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_modern_technology_background_with_blue_and_purple_gradients.png";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-40"
          style={{ 
            backgroundImage: `url(${heroBg})`, 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Animated grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-10"></div>
      </div>

      <div className="container px-6 relative z-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20 backdrop-blur-sm">
              PHP Laravel Developer
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Muhammad Sabeeh Safdar</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mb-8">
              Building scalable, efficient, and user-centric web applications with Laravel.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="rounded-full w-full sm:w-auto text-base h-12 px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow" onClick={scrollToProjects}>
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto text-base h-12 px-8 backdrop-blur-sm bg-background/50" onClick={scrollToContact}>
              Contact Me
            </Button>
            <Button size="lg" variant="ghost" className="rounded-full w-full sm:w-auto text-base h-12 px-8">
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-6 pt-8 text-muted-foreground"
          >
            <a href="https://github.com/MrSabeeh394" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Github className="h-6 w-6" />
            </a>
            <a href="https://linkedin.com/in/msabeeh394" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="mailto:sabi.dev394@gmail.com" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Mail className="h-6 w-6" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
