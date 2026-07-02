"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export default function Blog() {
  return (
    <section id="blog" className="bg-vert-clair py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Le blog de l&rsquo;élagueur
          </p>
          <h2 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            Conseils d&rsquo;expert pour vos arbres
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 lg:grid-cols-3"
        >
          {ARTICLES.map((article) => (
            <motion.article
              key={article.slug}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl"
            >
              <Link href={`/blog/${article.slug}`} aria-label={article.titre} className="block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-foret px-3 py-1 font-title text-xs font-bold text-white">
                    {article.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-anthracite/60">
                    <span>{article.date}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {article.lecture}
                    </span>
                  </div>
                  <h3 className="mt-3 font-title text-lg font-bold leading-snug text-foret">
                    {article.titre}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-anthracite/70">
                    {article.extrait}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-title text-sm font-bold text-securite">
                    Lire l&rsquo;article
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 text-center"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-foret px-6 py-3 font-title text-sm font-bold text-foret transition-colors hover:bg-foret hover:text-white"
          >
            Voir tous les articles
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
