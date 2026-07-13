"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import House from '../../images/house1.jpg'
import Image from 'next/image';
export default function FeaturedProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full bg-sand flex flex-col md:flex-row overflow-hidden"
      style={{ minHeight: "clamp(260px, 36vw, 480px)" }}
    >
      {/* ── Left: Image ── */}
      <motion.div
        className="relative w-full md:w-[60%] overflow-hidden"
        style={{ minHeight: "clamp(220px, 30vw, 420px)" }}
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="w-full h-full"
          initial={{ scale: 1.07 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            className="w-full h-full object-cover"
            src={House}
            alt="House"
          />
        </motion.div>
      </motion.div>

      {/* ── Right: Content ── */}
      <div
        className="w-full md:w-[40%] bg-sand flex items-center px-10 md:px-14 py-12 md:py-0"
        style={{ backgroundColor: "#F5F0EA" }}
      >
        <div className="max-w-sm">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.5, ease: "easeOut" }}
            className="text-[10px] tracking-[0.28em] font-medium uppercase mb-4"
            style={{ color: "#9B8E82" }}
          >
            Projeto em Destaque
          </motion.p>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.48, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-espresso leading-[1.1] mb-5 text-[#2C1A0E]"
            style={{
              fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
            }}
          >
            Vida Moderna Redefinida
          </motion.h2>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.55, ease: "easeOut" }}
            className="font-sans leading-relaxed mb-8"
            style={{
              color: "#5A4A3A",
              fontSize: "clamp(0.82rem, 1.3vw, 0.93rem)",
            }}
          >
            Uma fusão perfeita de arquitetura moderna e ambiente natural.
            Projetado para o conforto, construído para a vida.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.75, duration: 0.5, ease: "easeOut" }}
          >
            <motion.a
              href="#"
              whileHover={{
                backgroundColor: "#7A5C3A",
                color: "#F5F0EA",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="group inline-flex items-center gap-4 border font-sans font-semibold uppercase tracking-[0.2em] py-3.5 px-7 cursor-pointer"
              style={{
                fontSize: "11px",
                borderColor: "#7A5C3A",
                color: "#7A5C3A",
                backgroundColor: "transparent",
              }}
            >
              Explorar Projeto
              <motion.span
                animate={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                style={{ fontSize: "15px", lineHeight: 1 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}