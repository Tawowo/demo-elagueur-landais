"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TEMOIGNAGES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export default function Temoignages() {
  return (
    <section className="bg-creme py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Témoignages
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            Ils nous ont confié leurs arbres
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {TEMOIGNAGES.map((t) => (
            <motion.blockquote
              key={t.nom}
              variants={fadeUp}
              className="relative flex flex-col rounded-2xl border border-foret/10 bg-white p-7 shadow-sm"
            >
              <Quote
                className="absolute right-6 top-6 h-8 w-8 text-vert-clair"
                aria-hidden
              />
              <div
                className="flex gap-1"
                aria-label={`Note : ${t.note} étoiles sur 5`}
              >
                {Array.from({ length: t.note }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-securite text-securite"
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-anthracite/80">
                &laquo;&nbsp;{t.texte}&nbsp;&raquo;
              </p>
              <footer className="mt-6 border-t border-foret/10 pt-4">
                <p className="font-title text-sm font-bold text-foret">
                  {t.nom}
                </p>
                <p className="text-xs text-anthracite/60">{t.ville}</p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
