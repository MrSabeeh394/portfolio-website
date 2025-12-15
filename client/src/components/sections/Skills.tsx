import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Layout, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Languages & Frameworks",
    icon: <Code2 className="w-6 h-6 text-primary" />,
    skills: ["PHP", "Laravel", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend & Tools",
    icon: <Layout className="w-6 h-6 text-blue-500" />,
    skills: ["RESTful APIs", "MVC", "AJAX", "Laravel Sanctum", "Jetstream", "JWT", "Payment Gateway Integration"],
  },
  {
    title: "Databases & Version Control",
    icon: <Database className="w-6 h-6 text-purple-500" />,
    skills: ["MySQL", "PostgreSQL", "Git", "GitHub", "Composer"],
  },
  {
    title: "Soft Skills",
    icon: <Users className="w-6 h-6 text-green-500" />,
    skills: ["Problem-Solving", "Time Management", "Analytical Thinking", "Collaboration", "Communication"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold font-heading mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit that allows me to build robust and scalable full-stack applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-heading">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-normal">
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
