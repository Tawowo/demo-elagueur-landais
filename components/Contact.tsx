"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { CONTACT, SERVICES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const inputClass =
  "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-securite focus:outline-none focus:ring-2 focus:ring-securite/50";

export default function Contact() {
  const [envoye, setEnvoye] = useState(false);

  // Démo : le formulaire simule l'envoi. En production, brancher
  // une route API / Formspree / Resend ici.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnvoye(true);
  };

  return (
    <section id="devis" className="bg-foret py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Colonne infos */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p
            variants={fadeUp}
            className="font-title text-sm font-bold uppercase tracking-widest text-securite"
          >
            Devis gratuit
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-title text-3xl font-extrabold sm:text-4xl"
          >
            Demandez votre devis gratuit
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-md text-white/80">
            Décrivez votre besoin en deux minutes. Nous vous rappelons pour
            fixer une visite sur place — sans engagement.
          </motion.p>

          <motion.ul variants={stagger} className="mt-10 space-y-5">
            <motion.li variants={fadeUp}>
              <a
                href={CONTACT.phoneHref}
                className="group inline-flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                  <Phone className="h-5 w-5 text-securite" aria-hidden />
                </span>
                <span className="font-title text-lg font-bold group-hover:text-securite">
                  {CONTACT.phone}
                </span>
              </a>
            </motion.li>
            <motion.li variants={fadeUp}>
              <a
                href={`mailto:${CONTACT.email}`}
                className="group inline-flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                  <Mail className="h-5 w-5 text-securite" aria-hidden />
                </span>
                <span className="break-all text-sm group-hover:text-securite sm:text-base">
                  {CONTACT.email}
                </span>
              </a>
            </motion.li>
            <motion.li variants={fadeUp} className="inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <MapPin className="h-5 w-5 text-securite" aria-hidden />
              </span>
              <span>{CONTACT.ville}</span>
            </motion.li>
          </motion.ul>

          <motion.p
            variants={fadeUp}
            className="mt-10 inline-block rounded-xl border border-securite/40 bg-securite/10 px-5 py-3 text-sm font-medium"
          >
            Réponse sous 24h — Déplacement gratuit pour devis
          </motion.p>
        </motion.div>

        {/* Formulaire */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {envoye ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-10 text-center">
              <CheckCircle2 className="h-14 w-14 text-securite" aria-hidden />
              <h3 className="mt-5 font-title text-2xl font-bold">
                Demande envoyée !
              </h3>
              <p className="mt-3 max-w-sm text-white/80">
                Merci pour votre confiance. Nous vous recontactons sous 24h
                pour organiser la visite et le devis gratuit.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="prenom" className="mb-1.5 block text-sm font-medium">
                    Prénom
                  </label>
                  <input
                    id="prenom"
                    name="prenom"
                    required
                    placeholder="Votre prénom"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="telephone" className="mb-1.5 block text-sm font-medium">
                    Téléphone
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    required
                    placeholder="06 12 34 56 78"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="vous@exemple.fr"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="prestation" className="mb-1.5 block text-sm font-medium">
                  Type de prestation
                </label>
                <select
                  id="prestation"
                  name="prestation"
                  required
                  defaultValue=""
                  className={`${inputClass} [&>option]:text-anthracite`}
                >
                  <option value="" disabled>
                    Choisir une prestation…
                  </option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.titre}
                    </option>
                  ))}
                  <option value="autre">Autre / je ne sais pas</option>
                </select>
              </div>
              <div>
                <label htmlFor="description" className="mb-1.5 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Décrivez votre besoin : nombre d'arbres, hauteur approximative, accès…"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full animate-pulse-orange rounded-full bg-securite px-8 py-4 font-title text-base font-bold text-white transition-colors hover:bg-securite-fonce"
              >
                Envoyer ma demande
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
