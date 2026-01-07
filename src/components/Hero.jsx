import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center md:justify-center  overflow-hidden"
    >
      <div className="max-w-6xl  mx-auto flex flex-col md:flex-row items-center px-4 gap-28 md:gap-80">

        {/* Left Text */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Hi, I'm <span className="text-primary">Rakib</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
            MERN Stack Developer
          </h2>
          <p className="mb-6 text-gray-700 max-w-md mx-auto md:mx-0 leading-relaxed">
            I build modern, full-stack web applications using{" "}
            <span className="text-indigo-600 font-medium">MongoDB</span>,{" "}
            <span className="text-green-600 font-medium">Express</span>,{" "}
            <span className="text-blue-500 font-medium">React</span>,{" "}
            <span className="text-yellow-600 font-medium">Node.js</span>, Tailwind CSS, and DaisyUI. I am passionate about creating responsive and scalable solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center md:justify-start gap-4 mt-4">
            <motion.a
              href="/resume.pdf"
              className="btn btn-primary btn-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Download Resume
            </motion.a>

            <motion.a
              href="#contact"
              className="btn btn-outline btn-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        {/* Optional Right Side Visual / Illustration */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Optional: Add illustration / profile image / vector */}
          <div className="w-64 h-64 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full shadow-2xl animate-bounce-slow"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
