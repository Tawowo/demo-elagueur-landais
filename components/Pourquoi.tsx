"use client";

import { motion } from "framer-motion";
import { Award, Wrench, ShieldCheck, FileClock } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const ARGUMENTS = [
  {
    icon: Award,
    titre: "Cordiste certifié",
    texte: "Formation CS arboriste-élagueur : la grimpe et la taille dans les règles de l'art.",
  },
  {
    icon: Wrench,
    titre: "Équipement homologué",
    texte: "Cordes, harnais et EPI professionnels contrôlés avant chaque chantier.",
  },
  {
    icon: ShieldCheck,
    titre: "Assurance RC Pro à jour",
    texte: "Vous êtes couvert : chaque intervention est assurée en responsabilité civile professionnelle.",
  },
  {
    icon: FileClock,
    titre: "Devis gratuit sous 24h",
    texte: "Déplacement gratuit, diagnostic sur place, prix ferme annoncé avant de commencer.",
  },
];

export default function Pourquoi() {
  return (
    <section className="bg-vert-clair py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Pourquoi nous choisir
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            La sécurité n&rsquo;est pas une option
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ARGUMENTS.map(({ icon: Icon, titre, texte }) => (
            <motion.div
              key={titre}
              variants={fadeUp}
              className="rounded-2xl bg-white p-7 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-foret text-white">
                <Icon className="h-7 w-7" aria-hidden />
              </div>
              <h3 className="mt-5 font-title text-lg font-bold text-foret">
                {titre}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-anthracite/70">
                {texte}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
