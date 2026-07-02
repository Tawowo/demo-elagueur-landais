"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { REALISATIONS, type Categorie } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FILTRES = ["Tous", "Élagage", "Abattage", "Cordiste"] as const;
type Filtre = (typeof FILTRES)[number];

export default function Realisations() {
  const [filtre, setFiltre] = useState<Filtre>("Tous");

  const visibles =
    filtre === "Tous"
      ? REALISATIONS
      : REALISATIONS.filter((r) => r.categorie === (filtre as Categorie));

  return (
    <section id="realisations" className="bg-vert-clair py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Réalisations
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            Nos derniers chantiers
          </h2>
        </motion.div>

        {/* Filtres */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {FILTRES.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFiltre(f)}
              aria-pressed={filtre === f}
              className={`rounded-full px-5 py-2 font-title text-sm font-bold transition-colors ${
                filtre === f
                  ? "bg-foret text-white"
                  : "bg-white text-anthracite hover:bg-foret/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Galerie */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibles.map((r) => (
              <motion.figure
                key={r.titre}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="group relative overflow-hidden rounded-2xl shadow-md"
              >
                <div className="relative h-72">
                  <Image
                    src={r.image}
                    alt={r.titre}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/20 to-transparent" />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-securite px-3 py-1 font-title text-xs font-bold text-white">
                  {r.categorie}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-title text-base font-bold leading-snug">
                    {r.titre}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm text-white/80">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    {r.lieu}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
