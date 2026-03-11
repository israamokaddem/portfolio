"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white px-6 md:px-16"
    >
      {/* Animation d'apparition douce */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-3xl text-center"
      >
        {/* Nom principal */}
        <motion.h2
          className="text-5xl md:text-6xl font-bold mb-3 text-turquoise"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Qui je suis
        </motion.h2>

        {/* Sous-titre */}
        <motion.h3
          className="text-lg md:text-xl text-textDim mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Étudiante en Informatique — Licence 3
        </motion.h3>

        {/* Paragraphe principal */}
        <motion.p
          className="text-base md:text-lg leading-relaxed text-gray-300 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          Passionnée par le développement web et les interfaces élégantes,
          j’aime créer des expériences interactives alliant performance et créativité.
          Curieuse et rigoureuse, je souhaite orienter mon parcours vers l’ingénierie logicielle,
          tout en continuant à explorer l’univers du design numérique.
        </motion.p>

        {/* Détails rapides */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 text-sm md:text-base text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          <span className="border border-white/10 rounded-full px-4 py-2 bg-white/5">
            💻 React · Next.js · Tailwind CSS
          </span>
          <span className="border border-white/10 rounded-full px-4 py-2 bg-white/5">
            🧠 Python · Git · TypeScript
          </span>
          <span className="border border-white/10 rounded-full px-4 py-2 bg-white/5">
            🎯 Ingénierie logicielle
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
