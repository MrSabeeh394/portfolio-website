import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-secondary/30">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold font-heading mb-12">Education</h2>
          
          <div className="bg-card border border-border rounded-xl p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm">
            <div className="p-4 bg-primary/10 rounded-full text-primary">
              <GraduationCap className="w-10 h-10" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold font-heading">BS Computer Science</h3>
              <p className="text-primary font-medium">University of Agriculture Faisalabad — Pakistan</p>
              <p className="text-muted-foreground mt-1">2017 – 2021</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
