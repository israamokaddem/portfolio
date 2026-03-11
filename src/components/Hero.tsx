"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const [text, setText] = useState("");
  const [showScrollHint, setShowScrollHint] = useState(false);

  const fullText = "Bienvenue dans mon univers.";

  // effet d'écriture lettre par lettre après 5 secondes
  useEffect(() => {
    const startTyping = setTimeout(() => {
      let index = 0;
      const typing = setInterval(() => {
        setText(fullText.slice(0, index));
        index++;
        if (index > fullText.length) {
          clearInterval(typing);
          setShowScrollHint(true);
        }
      }, 100); // vitesse d’écriture (ms par lettre)
    }, 5000); // démarre après 5 secondes

    return () => clearTimeout(startTyping);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-black text-white flex flex-col items-center justify-center"
    >
      {/* ---- Image de fond ---- */}
      <img
        src="/portrait.jpg" // ⚠️ mets ta vraie image ici (place-la dans /public)
        alt="Isra Mokaddem"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* ---- Couche sombre ---- */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* ---- Texte principal ---- */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="relative z-10 text-4xl md:text-6xl font-bold text-center leading-tight"
      >
        {text}
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-block w-2 h-6 bg-turquoise ml-1 align-bottom"
        />
      </motion.h1>

      {/* ---- Indication scroll ---- */}
      {showScrollHint && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute bottom-10 text-textDim text-sm"
        >
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Faites défiler ↓
          </motion.span>
        </motion.div>
      )}
    </section>
  );
}
