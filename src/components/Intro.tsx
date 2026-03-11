"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Intro() {
  const [nameText, setNameText] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [quoteText, setQuoteText] = useState("");

  const fullName = "Isra Mokaddem";
  const fullQuote =
    "I turn computer logic into beautiful experiences that inspire people 💫";

  // Écriture du nom
  useEffect(() => {
    let i = 0;
    const nameInterval = setInterval(() => {
      setNameText(fullName.slice(0, i));
      i++;
      if (i > fullName.length) {
        clearInterval(nameInterval);
        // Après une pause, lancer la citation
        setTimeout(() => setShowQuote(true), 1000);
      }
    }, 150);
    return () => clearInterval(nameInterval);
  }, []);

  // Écriture de la citation
  useEffect(() => {
    if (showQuote) {
      let j = 0;
      const quoteInterval = setInterval(() => {
        setQuoteText(fullQuote.slice(0, j));
        j++;
        if (j > fullQuote.length) clearInterval(quoteInterval);
      }, 40);
      return () => clearInterval(quoteInterval);
    }
  }, [showQuote]);

  return (
    <section
      id="intro"
      className="relative h-screen w-full overflow-hidden bg-black text-white flex flex-col items-center justify-center"
    >
      {/* --- Halo turquoise diffus --- */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full bg-turquoise/10 blur-[200px]" />
      </div>

      {/* --- Nom qui s’écrit lettre par lettre --- */}
      <motion.h1
        className="relative z-10 text-turquoise text-6xl md:text-8xl font-bold tracking-wide text-center drop-shadow-[0_0_20px_rgba(64,224,208,0.8)]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        {nameText}
        {!showQuote && (
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block w-2 h-10 bg-turquoise ml-1 align-middle"
          />
        )}
      </motion.h1>

      {/* --- Citation (lettre par lettre aussi) --- */}
      {showQuote && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="mt-10 max-w-3xl text-center text-2xl md:text-3xl font-light text-gray-200 leading-relaxed"
        >
          {quoteText.split("computer logic").length > 1 ? (
            <>
              I turn{" "}
              <span className="text-turquoise">computer logic</span> into{" "}
              <span className="text-gray-300">beautiful experiences</span> that
              inspire <span className="text-turquoise font-semibold">people 💫</span>
            </>
          ) : (
            quoteText
          )}
        </motion.p>
      )}

      {/* --- Indicateur de scroll --- */}
      {showQuote && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 text-gray-400 text-sm"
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
