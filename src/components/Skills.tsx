"use client";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";

const skills = ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Python", "Git"];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Compétences</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((s, i) => (
          <motion.span
            key={s}
            variants={scaleIn(i * 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="badge bg-white/5"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
