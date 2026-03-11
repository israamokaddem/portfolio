"use client";
import { motion } from "framer-motion";
import { fadeUp, scaleIn } from "@/lib/motion";

const projects = [
  { title: "Projet 1 — Dashboard React", tags: ["React", "TypeScript"], desc: "Dashboard interactif avec graphiques." },
  { title: "Projet 2 — API Python", tags: ["Python", "FastAPI"], desc: "API REST simple pour gérer des ressources." },
  { title: "Projet 3 — Site vitrine", tags: ["HTML", "CSS", "GSAP"], desc: "One-page animé avec effets fluides." },
];

export default function Projects() {
  return (
    <section id="projets" className="scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Mes projets</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            variants={scaleIn(i * 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="card p-6 hover:shadow-glow transition"
          >
            <div className="mb-4 h-36 rounded-blob bg-white/5" />
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-textDim">{p.desc}</p>
            <div className="mt-3 flex gap-2 flex-wrap">
              {p.tags.map(t => <span key={t} className="badge">{t}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
