"use client";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/motion";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20">
      <motion.div
        variants={fadeIn(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="card p-6 md:p-10 border-turquoise/20"
      >
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Contact</h2>
        <form className="grid gap-4 md:grid-cols-2">
          <input placeholder="Nom" className="rounded-blob bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-turquoise/40" />
          <input placeholder="Email" className="rounded-blob bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-turquoise/40" />
          <textarea placeholder="Message" className="md:col-span-2 rounded-blob bg-white/5 px-4 py-3 h-32 outline-none focus:ring-2 focus:ring-turquoise/40" />
          <button type="submit" className="btn-primary md:w-fit">Envoyer</button>
        </form>
        <p className="mt-4 text-sm text-textDim">
          Ou sur LinkedIn :{" "}
          <a className="text-turquoise hover:text-turquoiseSoft" href="https://www.linkedin.com/in/isra-mokaddem" target="_blank">
            /isra-mokaddem
          </a>
        </p>
      </motion.div>
    </section>
  );
}
