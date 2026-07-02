"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SERVICES, type Service } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

/* Icônes SVG métier dessinées sur mesure (24x24, stroke) */
function ServiceIcon({ type }: { type: Service["icone"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-7 w-7",
    "aria-hidden": true,
  };
  switch (type) {
    case "elagage": // sécateur / branche taillée
      return (
        <svg {...common}>
          <path d="M4 20 14 10" />
          <path d="M14 10c2-2 3-5 3-7 2 0 4 2 4 4 0 2-3 3-7 3Z" />
          <circle cx="5.5" cy="18.5" r="2" />
          <path d="M9 15l3 3" />
        </svg>
      );
    case "abattage": // tronçonneuse stylisée
      return (
        <svg {...common}>
          <rect x="2" y="9" width="10" height="6" rx="2" />
          <path d="M12 10h7l3 2-3 2h-7" />
          <path d="M14 12h1M17 12h1" />
          <path d="M5 15v3" />
        </svg>
      );
    case "cordiste": // mousqueton + corde
      return (
        <svg {...common}>
          <path d="M12 2v5" />
          <path d="M9 11a4.5 4.5 0 1 0 6 0" />
          <path d="M12 7a3 3 0 0 1 3 3" />
          <path d="M12 15v7" />
        </svg>
      );
    case "broyage": // copeaux / broyeur
      return (
        <svg {...common}>
          <path d="M3 14l6-8 4 5" />
          <rect x="13" y="11" width="8" height="7" rx="1.5" />
          <path d="M13 21l1.5-2M17 21l1-2M20.5 21l1-2" />
        </svg>
      );
    case "soins": // feuille + croix de soin
      return (
        <svg {...common}>
          <path d="M12 21c-5 0-8-3-8-8 0-5 4-9 10-10 1 6-1 12-6 14" />
          <path d="M16 6v6M13 9h6" />
        </svg>
      );
    case "debroussaillage": // herbes coupées
      return (
        <svg {...common}>
          <path d="M4 20c1-4 0-7-1-9M9 20c1-5 0-9-1-12M14 20c1-4 .5-8 0-10M19 20c1-3 .5-6 0-8" />
          <path d="M2 20h20" />
        </svg>
      );
  }
}

export default function Services() {
  return (
    <section id="services" className="bg-creme py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Nos services
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            De la taille douce au démontage complet
          </h2>
          <p className="mt-4 text-anthracite/70">
            Chaque intervention commence par un diagnostic sur place et un
            devis gratuit. Le chantier est rendu propre, systématiquement.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.slug}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group overflow-hidden rounded-2xl border-2 border-transparent bg-white shadow-sm transition-colors duration-300 hover:border-securite hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.titre}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foret/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-securite text-white shadow-lg">
                  <ServiceIcon type={service.icone} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-title text-xl font-bold text-foret">
                  {service.titre}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-anthracite/70">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-anthracite/80"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-securite"
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
