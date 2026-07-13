"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const navLinks = ["INÍCIO", "SOBRE", "PROJETOS", "SERVIÇOS", "PROCESSO", "CONTATO"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-0 left-0 right-0 z-50 w-full"
    >
      <div className="mx-auto flex items-center justify-between px-6 py-5 md:px-10 lg:px-14">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          {/* Triangle logo mark */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-shrink-0"
          >
            <polygon points="16,2 30,28 2,28" fill="#2C1A0E" />
            <polygon points="16,10 25,26 7,26" fill="#7A5C3A" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display font-700 text-espresso text-xl tracking-widest font-bold">
              NEXARCH
            </span>
            <span className="text-[9px] tracking-[0.25em] text-oak font-sans font-medium uppercase mt-0.5">
              ARQUITETOS
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav Links */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="hidden md:flex items-center gap-7 list-none m-0 p-0"
        >
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.07, duration: 0.4 }}
            >
              <a
                href="#"
                className={`text-[11px] tracking-[0.18em] font-medium font-sans transition-colors duration-200 relative group ${
                  link === "INÍCIO"
                    ? "text-espresso"
                    : "text-espresso/60 hover:text-espresso"
                }`}
              >
                {link}
                {link === "INÍCIO" && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-oak rounded-full" />
                )}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-oak/60 rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            </motion.li>
          ))}
        </motion.ul>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
          className="hidden md:block"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.03, backgroundColor: "#2C1A0E" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="inline-block bg-espresso text-sand text-[11px] tracking-[0.2em] font-semibold font-sans py-3 px-6 uppercase cursor-pointer"
            style={{ letterSpacing: "0.18em" }}
          >
            ENTRE EM CONTATO
          </motion.a>
        </motion.div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-espresso"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-espresso"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-espresso"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden overflow-hidden bg-sand/95 backdrop-blur-sm border-t border-oak/10"
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[12px] tracking-[0.2em] font-medium text-espresso/70 hover:text-espresso py-2 border-b border-oak/10 last:border-0"
            >
              {link}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 inline-block bg-espresso text-sand text-[11px] tracking-[0.18em] font-semibold text-center py-3 px-6 uppercase"
          >
            ENTRE EM CONTATO
          </a>
        </div>
      </motion.div>
    </motion.nav>
  );
}