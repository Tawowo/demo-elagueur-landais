import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { ARTICLES, CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Le Blog — Conseils d'élagage en Sarthe | Landais Cordiste & Élagueur",
  description:
    "Conseils d'expert sur l'élagage, l'abattage et l'entretien des arbres en Sarthe et Maine-et-Loire, par Landais Cordiste & Élagueur.",
};

export default function BlogPage() {
  return (
    <main className="bg-creme pb-20 pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-title text-sm font-bold uppercase tracking-widest text-securite">
            Le blog de l&rsquo;élagueur
          </p>
          <h1 className="mt-3 font-title text-3xl font-extrabold text-foret sm:text-4xl">
            Conseils d&rsquo;expert pour vos arbres
          </h1>
          <p className="mt-4 text-anthracite/70">
            Élagage, abattage, sécurité : nos conseils pour prendre soin de
            vos arbres en Sarthe et Maine-et-Loire.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl"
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
                  <h2 className="mt-3 font-title text-lg font-bold leading-snug text-foret">
                    {article.titre}
                  </h2>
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
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl bg-foret px-8 py-10 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-title text-xl font-bold">
              Un arbre à faire élaguer ou abattre ?
            </p>
            <p className="mt-1 text-white/80">
              Devis gratuit sous 24h, intervention à {CONTACT.ville}.
            </p>
          </div>
          <Link
            href="/#devis"
            className="shrink-0 rounded-full bg-securite px-6 py-3 font-title text-sm font-bold text-white transition-colors hover:bg-securite-fonce"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </main>
  );
}
