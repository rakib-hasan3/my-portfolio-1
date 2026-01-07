import React from "react";
import { motion } from "framer-motion";

const skills = {
  frontend: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "DaisyUI"],
  backend: ["Node.js", "Express.js"],
  database: ["MongoDB"],
  tools: ["Git", "GitHub", "Firebase"]
};

// Color map for badges
const badgeColors = {
  frontend: "bg-purple-200 text-purple-800",
  backend: "bg-green-200 text-green-800",
  database: "bg-yellow-200 text-yellow-800",
  tools: "bg-blue-200 text-blue-800"
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {Object.keys(skills).map((category, idx) => (
            <motion.div
              key={category}
              className="card bg-white shadow-lg p-6 rounded-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              // viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.03, boxShadow: "0 15px 25px rgba(0,0,0,0.2)" }}
            >
              <h3 className="text-xl font-semibold mb-4 text-primary capitalize">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills[category].map((skill, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${badgeColors[category]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;
