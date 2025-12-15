import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "The Legisnation",
    category: "Admin Panels",
    description: "Admin panel for policy innovation with dynamic forms and ChatGPT integration for structured drafts.",
    tags: ["Laravel", "ChatGPT API", "Dynamic Forms"],
    link: "https://thelegisnation.com/login",
    github: null,
  },
  {
    title: "Saakin – Real Estate Directory",
    category: "Payment",
    description: "Real estate platform with Skipcash integration, recurring payments, and SEO optimization boosting traffic by 15%.",
    tags: ["Laravel", "Skipcash", "SEO", "Recurring Payments"],
    link: "https://saakin.qa",
    github: null,
  },
  {
    title: "Play-Badminton Admin Panel",
    category: "Admin Panels",
    description: "Event management system with match result management and streamlined manual workflows.",
    tags: ["Laravel", "Event Management", "Workflow Automation"],
    link: null,
    github: "https://github.com/MrSabeeh394",
  },
  {
    title: "KidsTimeOut – Attractions API",
    category: "APIs",
    description: "Built RESTful APIs for registration and search with seamless backend–frontend integration.",
    tags: ["RESTful API", "Backend Integration", "Search"],
    link: null,
    github: "https://github.com/MrSabeeh394",
  },
  {
    title: "SmileSizter – Classified Ads",
    category: "APIs",
    description: "Classified ads platform with APIs for ad management, real-time chat, and Google login integration.",
    tags: ["Laravel", "Real-time Chat", "Google Login", "Ads API"],
    link: null,
    github: "https://github.com/MrSabeeh394",
  },
];

const filters = ["All", "Laravel", "APIs", "Payment", "Admin Panels"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Laravel") return project.tags.includes("Laravel") || project.category === "Laravel";
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="py-20">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold font-heading mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            A selection of projects demonstrating my expertise in Laravel, API development, and system architecture.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className="rounded-full"
                size="sm"
              >
                {filter}
              </Button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                    </div>
                    <CardTitle className="font-heading text-xl">{project.title}</CardTitle>
                    <CardDescription className="line-clamp-3 mt-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-4 pt-4 border-t border-border/50">
                    {project.link && (
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button variant={project.link ? "ghost" : "outline"} size="sm" className="w-full" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
