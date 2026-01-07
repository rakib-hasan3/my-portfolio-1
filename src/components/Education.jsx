import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    id: 1,
    degree: "Bachelor of Science (BSc)",
    subject: "Computer Science & Engineering",
    institute: "Your University Name",
    year: "2020 – 2024",
    desc: "Studied core computer science subjects including programming, data structures, databases, and web technologies.",
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC)",
    subject: "Science",
    institute: "Your College Name",
    year: "2017 – 2019",
    desc: "Focused on mathematics, physics, and chemistry which built a strong analytical foundation.",
  },
];

const EducationJourney = () => {
  return (
    <section id="education" className="py-16 ">
      <div className="max-w-4xl mx-auto px-4">

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Education <span className="text-primary">Journey</span>
        </h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-primary pl-6 space-y-10">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              // viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              {/* Dot */}
              <span className="absolute -left-[38px] top-6 w-4 h-4 bg-primary rounded-full"></span>

              <h3 className="text-xl font-semibold text-gray-800">
                {edu.degree}
              </h3>

              <p className="text-primary font-medium">
                {edu.subject}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {edu.institute} • {edu.year}
              </p>

              <p className="text-gray-600 mt-3 leading-relaxed">
                {edu.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationJourney;
