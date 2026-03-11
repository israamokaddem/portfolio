"use client";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      variants={{ hidden: { y: -20, opacity: 0 }, show: { y: 0, opacity: 1 } }}
      initial="hidden"
      animate="show"
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-40 border-b border-white/5 bg-ink/70 backdrop-blur"
    >
      <nav className="container-lg flex h-14 items-center justify-between">
        <a href="#" className="font-semibold tracking-wide">
          <span className="text-turquoise">Isra</span> Mokaddem
        </a>
        <ul className="hidden gap-6 text-sm text-textDim md:flex">
          <li><a href="#projets" className="hover:text-white">Projets</a></li>
          <li><a href="#skills" className="hover:text-white">Compétences</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>
        <a href="#contact" className="btn-primary text-sm">Me contacter</a>
      </nav>
    </motion.header>
  );
}
