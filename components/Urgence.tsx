"use client";

import { motion } from "framer-motion";
import { FileText, Timer, HardHat } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const BADGES = [
  { icon: FileText, label: "Devis gratuit" },
  { icon: Timer, label: "Intervention rapide" },
  { icon: HardHat, label: "Travail en hauteur sécurisé" },
];

export default function Urgence() {
  return (
    <section id="urgence" className="bg-foret py-16 text-white sm:py-20">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-5xl px-4 text-center sm:px-6"
      >
        <motion.h2
          variants={fadeUp}
          className="font-title text-2xl font-bold leading-snug sm:text-4xl"
        >
          Arbre dangereux ?{" "}
          <span className="text-securite">Intervention rapide sous 48h</span>{" "}
          sur La Flèche et dans un rayon de 50 km.
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8"
        >
          {BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 sm:w-auto"
            >
              <Icon className="h-6 w-6 shrink-0 text-securite" aria-hidden />
              <span className="font-title text-sm font-bold sm:text-base">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
