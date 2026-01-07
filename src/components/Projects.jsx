import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/project-1.png"

const projects = [
  {
    id: 1,
    title: "Roommate Finder app",
    description:
      "A full-stack e-commerce application with authentication, product management, and order system.",
    image: image1,
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    live: "https://roommate-finder-001.netlify.app/",
    github: "https://github.com/rakib-hasan3/roommate-finder-client",
  },
  // {
  //   id: 2,
  //   title: "Task Management App",
  //   description:
  //     "A task management app with CRUD functionality and responsive UI.",
  //   image: "https://via.placeholder.com/400x250.png?text=Task+Manager",
  //   tech: ["React", "Firebase", "Tailwind"],
  //   live: "https://your-live-link.com",
  //   github: "https://github.com/your-github",
  // },
  // {
  //   id: 3,
  //   title: "Portfolio Website",
  //   description:
  //     "A responsive personal portfolio built with React, Tailwind CSS, and DaisyUI.",
  //   image: "https://via.placeholder.com/400x250.png?text=Portfolio",
  //   tech: ["React", "Tailwind", "DaisyUI"],
  //   live: "https://your-live-link.com",
  //   github: "https://github.com/your-github",
  // },
];

// Badge colors
const badgeColors = {
  React: "bg-blue-500 text-white",
  "Node.js": "bg-green-500 text-white",
  Express: "bg-gray-700 text-white",
  MongoDB: "bg-green-700 text-white",
  Tailwind: "bg-teal-400 text-white",
  DaisyUI: "bg-pink-400 text-white",
  Firebase: "bg-yellow-400 text-white",
};

const Projects = () => {
  return (
    <section id="projects" className="py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          My <span className="text-primary">Projects</span>
        </h2>
        {/* sm:grid-cols-2 lg:grid-cols-3 */}
        <div className="grid gap-8 ">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              // viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="text-sm text-gray-300 mt-1">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-2 py-1 rounded-full text-xs font-medium ${badgeColors[tech] || "bg-gray-500 text-white"
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 mt-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-xs"
                  >
                    Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-xs text-white border-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
