import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold font-heading mb-8 text-center">About Me</h2>
          
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a results-driven <span className="text-foreground font-medium">PHP Laravel Developer</span> with 2+ years of experience building high-performance web applications. 
              Skilled in <span className="text-primary">Laravel</span>, RESTful APIs, MySQL/PostgreSQL, authentication systems, payment gateways, and clean code architecture. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              I have strong proficiency in frontend technologies like Blade, Bootstrap, Tailwind, JavaScript, and AJAX. 
              I am known for collaboration, debugging, scalable design, and delivering optimized solutions that solve real business problems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
