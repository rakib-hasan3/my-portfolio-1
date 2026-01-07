import React from "react";
import { motion } from "framer-motion";
import profileImage from "../assets/image-2.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 md:pl-12  "
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-4 gap-20    ">

        {/* Text */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            About <span className="text-primary">Me</span>
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Hi, I’m <span className="text-primary font-semibold">Rakib</span>, a
            <span className="text-purple-600 font-semibold"> MERN Stack Developer</span> passionate about building modern and responsive web applications.
            I enjoy turning ideas into real projects and constantly learning new technologies.
          </p>

          <p className="text-gray-700 leading-relaxed">
            I love <span className="text-indigo-500 font-medium">React</span> and creating
            <span className="text-green-500 font-medium"> interactive web experiences</span> that delight users.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={profileImage}
            alt="Rakib"
            className="rounded-lg shadow-2xl w-64 md:w-80 hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
