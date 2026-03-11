"use client";
import { motion } from "framer-motion";

export default function BlobBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-turquoise/20 blur-3xl"
        animate={{ x: [0, 40, -20, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-turquoise/15 blur-3xl"
        animate={{ x: [0, -30, 10, 0], y: [0, -15, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
