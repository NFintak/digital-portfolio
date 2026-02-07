import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A full-featured admin dashboard for managing products, orders, and customers with real-time analytics.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description: "A collaborative task manager with drag-and-drop functionality, team workspaces, and deadline tracking.",
    tech: ["Next.js", "Tailwind CSS", "MongoDB", "Socket.io"],
    github: "#",
    live: "#",
  },
  {
    title: "Weather Forecast App",
    description: "A beautiful weather application with location-based forecasts, interactive maps, and weather alerts.",
    tech: ["React", "OpenWeather API", "Leaflet", "CSS3"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Generator",
    description: "A CLI tool that generates customizable portfolio websites from a simple configuration file.",
    tech: ["Node.js", "EJS", "CSS", "CLI"],
    github: "#",
    live: null,
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've worked on recently
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/30"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 gradient-subtle rounded-xl">
                  <Folder className="text-primary" size={24} />
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={20} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-secondary rounded-full text-xs font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            View more on GitHub <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
