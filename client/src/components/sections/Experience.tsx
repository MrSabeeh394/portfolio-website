import { motion } from "framer-motion";
import { Calendar, Building2 } from "lucide-react";

const experiences = [
  {
    company: "Novatore Solutions",
    role: "Associate PHP Laravel Developer",
    period: "Jun 2025 – Present",
    achievements: [
      "Improved system uptime by 30% and user satisfaction by 15%.",
      "Reduced query response time by 20% through DB optimization.",
      "Integrated Stripe/PayPal, boosting revenue by 15%.",
      "Improved UX by 25% with AJAX + optimized Blade templates.",
      "Implemented authentication using Sanctum & JWT, reducing unauthorized access by 50%.",
      "Mentored junior developers, improving code quality by 10%.",
      "Enhanced SEO performance, increasing organic traffic by 18%.",
      "Created custom activity logging system for analytics.",
    ],
  },
  {
    company: "Blue Horn Technologies",
    role: "PHP Laravel Developer",
    period: "May 2024 – May 2025",
    achievements: [
      "Built several Laravel applications with clean, reusable code.",
      "Reduced auth failures by 40% using Jetstream/Sanctum.",
      "Developed REST APIs for 3 applications, enabling mobile integration.",
      "Built complete admin panel for Play Badminton, reducing admin time by 35%.",
      "Implemented queue jobs & email notifications.",
      "Improved debugging efficiency by reducing incident resolution time by 25%.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold font-heading mb-4">Professional Experience</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Connector - Hidden on mobile, visible on desktop */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border -translate-x-1/2 md:last:bottom-auto md:last:h-full">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              </div>

              <div className={`md:flex items-start justify-between gap-10 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2 mb-4 md:mb-0" />
                
                <div className="md:w-1/2 relative">
                  {/* Mobile Timeline dot */}
                  <div className="md:hidden absolute -left-[37px] top-1 w-3 h-3 rounded-full bg-primary" />
                  <div className="md:hidden absolute -left-[32px] top-4 bottom-0 w-px bg-border" />

                  <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col gap-2 mb-4">
                      <h3 className="text-xl font-bold font-heading text-primary">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-foreground font-medium">
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
