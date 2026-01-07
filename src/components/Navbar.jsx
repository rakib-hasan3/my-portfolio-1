import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection for background change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["home", "about", "skills", "projects","education", "contact"];

  return (
    <motion.nav
      className={`fixed top-0 z-50 w-full transition-all ${
        scrolled ? "bg-base-100 shadow-lg" : "bg-transparent"
      }`}
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 container  py-3">
        {/* Logo */}
        <motion.a
          href="#home"
          className="text-xl font-bold"
          whileHover={{ scale: 1.1, rotate: 2 }}
        >
          Rakib <span className="text-primary">.dev</span>
        </motion.a>

        {/* Menu */}
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <motion.a
              key={link}
              href={`#${link}`}
              onClick={() => setActive(link)}
              className={`capitalize hover:text-primary transition-colors ${
                active === link ? "text-primary font-semibold" : "text-gray-700"
              }`}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Resume Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <a
            href="/resume.pdf"
            className="btn btn-primary btn-sm"
            download
          >
            Resume
          </a>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
