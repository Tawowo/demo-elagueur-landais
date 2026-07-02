"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { IMAGES } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const BADGES = [
  "Assurance RC Pro",
  "Formation certifiée",
  "La Flèche & alentours",
];

export default function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Photo de fond */}
      <Image
        src={IMAGES.hero}
        alt="Élagueur cordiste professionnel en train de grimper dans un arbre"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-foret/80" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-28 text-center sm:px-6"
      >
        {/* Badge sécurité */}
        <motion.div
          variants={item}
          className="mx-auto mb-8 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 backdrop-blur-sm"
        >
          {BADGES.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white sm:text-sm"
            >
              <ShieldCheck className="h-4 w-4 text-securite" aria-hidden />
              {b}
            </span>
          ))}
        </motion.div>

        {/* Titre */}
        <motion.h1
          variants={item}
          className="font-title text-4xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl"
        >
          Landais Cordiste
          <span className="block text-securite">&amp; Élagueur</span>
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/90 sm:text-xl"
        >
          Spécialiste de l&rsquo;élagage et de l&rsquo;abattage en hauteur —
          La Flèche (72)
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#devis"
            className="w-full rounded-full bg-securite px-8 py-4 font-title text-base font-bold text-white shadow-lg transition-colors hover:bg-securite-fonce sm:w-auto"
          >
            Demander un devis gratuit
          </a>
          <a
            href="#realisations"
            className="w-full rounded-full border-2 border-white px-8 py-4 font-title text-base font-bold text-white transition-colors hover:bg-white hover:text-foret sm:w-auto"
          >
            Voir nos réalisations
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <a
        href="#urgence"
        aria-label="Découvrir la suite"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70"
      >
        <ChevronDown className="h-8 w-8 animate-scroll-hint" aria-hidden />
      </a>
    </section>
  );
}
