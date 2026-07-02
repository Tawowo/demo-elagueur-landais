"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { VILLES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

/* Carte stylisée : La Flèche au centre, rayon de 50 km */
function CarteRayon() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Zone d'intervention : La Flèche et un rayon de 50 kilomètres"
      className="mx-auto w-full max-w-md"
    >
      {/* Cercles de rayon */}
      <circle cx="200" cy="200" r="170" fill="#2D5016" opacity="0.06" />
      <circle cx="200" cy="200" r="170" fill="none" stroke="#2D5016" strokeWidth="2" strokeDasharray="6 8" opacity="0.5" />
      <circle cx="200" cy="200" r="105" fill="#2D5016" opacity="0.08" />
      <circle cx="200" cy="200" r="105" fill="none" stroke="#2D5016" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.4" />

      {/* Villes satellites : positions approximatives autour de La Flèche */}
      {[
        { x: 268, y: 96, label: "Le Mans" },
        { x: 112, y: 296, label: "Saumur" },
        { x: 300, y: 236, label: "Château-du-Loir" },
        { x: 116, y: 216, label: "Baugé-en-Anjou" },
      ].map((v) => (
        <g key={v.label}>
          <line x1="200" y1="200" x2={v.x} y2={v.y} stroke="#2D5016" strokeWidth="1" opacity="0.25" />
          <circle cx={v.x} cy={v.y} r="6" fill="#2D5016" />
          <text
            x={v.x}
            y={v.y - 14}
            textAnchor="middle"
            fill="#1C1C1C"
            fontSize="13"
            fontFamily="var(--font-inter)"
            fontWeight="500"
          >
            {v.label}
          </text>
        </g>
      ))}

      {/* La Flèche au centre */}
      <circle cx="200" cy="200" r="26" fill="#E8670A" opacity="0.2">
        <animate attributeName="r" values="20;30;20" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="200" r="11" fill="#E8670A" />
      <text x="200" y="243" textAnchor="middle" fill="#2D5016" fontSize="16" fontFamily="var(--font-montserrat)" fontWeight="700">
        La Flèche
      </text>

      {/* Légende rayon */}
      <text x="200" y="46" textAnchor="middle" fill="#2D5016" fontSize="12" fontFamily="var(--font-inter)" opacity="0.7">
        rayon 50 km
      </text>
    </svg>
  );
}

export default function Zone() {
  return (
    <section className="bg-creme py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Zone d&rsquo;intervention
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            La Flèche et 50 km alentour
          </h2>
          <p className="mt-4 text-anthracite/70">
            Basés à La Flèche, nous intervenons dans toute la Sarthe sud et
            le Maine-et-Loire nord. Le déplacement pour le devis est toujours
            gratuit.
          </p>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-8 space-y-3"
          >
            {VILLES.map((ville) => (
              <motion.li
                key={ville.nom}
                variants={fadeUp}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                  ville.principale
                    ? "bg-foret text-white"
                    : "bg-vert-clair text-anthracite"
                }`}
              >
                <MapPin
                  className={`h-5 w-5 shrink-0 ${
                    ville.principale ? "text-securite" : "text-foret"
                  }`}
                  aria-hidden
                />
                <span className="font-title font-bold">{ville.nom}</span>
                <span
                  className={`ml-auto text-sm ${
                    ville.principale ? "text-white/70" : "text-anthracite/60"
                  }`}
                >
                  {ville.detail}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <CarteRayon />
        </motion.div>
      </div>
    </section>
  );
}
