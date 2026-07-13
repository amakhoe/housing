"use client";

import { motion, Variants } from "framer-motion";
import House from '@/images/house1.jpg'
import Image from "next/image";
const words = ["Projetando", "Espaços."];
const words2 = ["Construindo", "Legados."];

const wordVariant: Variants = {
  hidden: { y: 60, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.5 + i * 0.12,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-sand flex items-center">
      {/* Background Architecture Image — right side, bleeds edge */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        {/* Actual image */}
        <Image
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          src={House}
          alt="house"
        />
        {/* Left gradient overlay — fades image into the sand background */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background:
              "linear-gradient(to right, #F5F0EA 0%, #F5F0EA 30%, rgba(245,240,234,0.85) 50%, rgba(245,240,234,0.2) 75%, transparent 100%)",
          }}
        />
        {/* Bottom subtle gradient for grounding */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: "linear-gradient(to top, rgba(245,240,234,0.5) 0%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full mx-auto px-6 md:px-10 lg:px-14 pt-32 pb-20">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="block w-8 h-px bg-oak" />
            <span className="text-[10px] tracking-[0.3em] text-oak font-medium uppercase font-sans">
              Arquitetura & Design
            </span>
          </motion.div>

          {/* Headline Line 1 */}
          <div className="overflow-hidden">
            <div className="flex gap-4 flex-wrap">
              {words.map((word, i) => (
                <motion.span
                  key={word + i}
                  custom={i}
                  variants={wordVariant}
                  initial="hidden"
                  animate="visible"
                  className="font-display font-bold text-espresso leading-[1.05]"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                    display: "inline-block",
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Headline Line 2 */}
          <div className="overflow-hidden">
            <div className="flex gap-4 flex-wrap">
              {words2.map((word, i) => (
                <motion.span
                  key={word + i}
                  custom={i + 2}
                  variants={wordVariant}
                  initial="hidden"
                  animate="visible"
                  className="font-display font-bold text-espresso leading-[1.05]"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                    display: "inline-block",
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Body copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6, ease: "easeOut" }}
            className="mt-6 text-body-text font-sans font-normal leading-relaxed max-w-xs"
            style={{ fontSize: "clamp(0.85rem, 1.5vw, 0.95rem)" }}
          >
            Criamos arquitetura inovadora, funcional e sustentável que inspira e
            resiste ao teste do tempo.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
            className="mt-10"
          >
            <motion.a
              href="#"
              whileHover={{ backgroundColor: "#5C4228", paddingRight: "2.5rem" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="group inline-flex items-center gap-4 bg-oak text-sand text-[11px] tracking-[0.22em] font-semibold font-sans py-4 px-8 uppercase cursor-pointer"
            >
              VEJA NOSSO TRABALHO
              <motion.span
                className="text-sand/80 text-base leading-none"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      
    </section>
  );
}