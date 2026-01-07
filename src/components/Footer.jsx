import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Logo */}
        <div className="text-white font-bold text-xl">
          Rakib <span className="text-primary">.dev</span>
        </div>

        {/* Links */}
        <div className="flex gap-6">
          <a href="#home" className="hover:text-primary transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-primary transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-primary transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-primary transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-primary transition-colors">
            Contact
          </a>
        </div>

        {/* Social */}
        <div className="flex gap-4">
          <a
            href="https://github.com/rakib-hasan3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-colors text-lg"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/rakibhasanashik861/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-500 transition-colors text-lg"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:your-email@gmail.com"
            className="text-gray-300 hover:text-red-500 transition-colors text-lg"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Rakib.dev. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
