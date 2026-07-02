import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/data";

type Props = { params: { slug: string } };

const CONTENU: Record<string, string> = {
  "quand-elaguer-ses-arbres": `L'élagage est une intervention délicate qui doit respecter le cycle biologique de l'arbre. En Sarthe comme ailleurs, le calendrier idéal varie selon les essences.

**Les arbres fruitiers** se taillent de préférence en fin d'hiver (février-mars), juste avant la reprise de végétation. Cela limite les risques de maladies fongiques et favorise une belle fructification.

**Les feuillus** (chênes, frênes, érables) supportent bien une taille en hiver, lorsque la sève est au repos. Évitez absolument la période de montée de sève (avril-mai), où les plaies cicatrisent mal.

**Les conifères** peuvent être taillés presque toute l'année, mais la période estivale (juillet-août) est idéale car la résine protège naturellement les coupes.

**Cas particulier : les arbres dangereux.** Une branche morte ou un arbre instable ne connaît pas de saison. Dans ce cas, l'intervention est prioritaire quelle que soit la période. N'attendez pas — contactez un professionnel dès que vous détectez un risque.

Chez Landais Cordiste & Élagueur, nous établissons un diagnostic gratuit et vous conseillons le meilleur moment pour intervenir selon l'essence et l'état de votre arbre.`,

  "cordiste-vs-nacelle": `Quand il s'agit d'intervenir en hauteur sur un arbre, deux grandes techniques s'affrontent : la nacelle élévatrice et la grimpe sur corde. Voici une comparaison honnête.

**La nacelle : rapide mais contraignante**
La nacelle permet d'intervenir rapidement et de transporter du matériel lourd. Mais elle nécessite un accès dégagé, un terrain ferme, et laisse souvent des traces dans les jardins. Certaines zones sont tout simplement inaccessibles.

**La grimpe sur corde : précision et respect du terrain**
Le cordiste monte dans l'arbre lui-même, équipé de harnais certifiés et de cordes homologuées. Il peut atteindre n'importe quelle branche, dans n'importe quel espace, sans abîmer ni la pelouse ni les plates-bandes.

**Notre recommandation**
Pour la plupart des jardins résidentiels, la grimpe sur corde est la solution la plus adaptée : plus précise, moins invasive, et souvent plus simple à mettre en œuvre que la mobilisation d'une nacelle. C'est la technique que nous privilégions sur la majorité de nos chantiers autour de La Flèche.`,

  "arbre-dangereux-comment-reagir": `Après un coup de vent ou une tempête, certains arbres peuvent devenir dangereux. Voici les bons réflexes à adopter.

**Les signaux d'alerte**
- Branche fendue en V (codominante) avec fissure visible
- Arbre penché de façon soudaine après un épisode venteux
- Racines soulevées côté opposé à l'inclinaison
- Champignons au pied du tronc (signe de pourriture interne)

**Ce qu'il ne faut surtout pas faire**
Ne tentez pas de couper une grosse branche vous-même. Une branche de plus de 5 cm de diamètre peut peser plusieurs centaines de kilos et sa chute est imprévisible. Ne vous approchez pas d'un arbre dont les racines sont soulevées.

**La bonne réaction**
Sécurisez la zone, éloignez personnes et véhicules, et appelez un élagueur professionnel. Chez Landais Cordiste & Élagueur, nous intervenons rapidement pour toute situation d'urgence sur La Flèche et dans un rayon de 50 km.`,
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: `${article.titre} | Landais Cordiste & Élagueur`,
    description: article.extrait,
  };
}

export default function ArticlePage({ params }: Props) {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const autres = ARTICLES.filter((a) => a.slug !== article.slug);
  const paragraphes = (CONTENU[article.slug] ?? article.extrait).split("\n\n");

  return (
    <main className="bg-creme pb-20 pt-16">
      <div className="relative h-72 sm:h-96">
        <Image
          src={article.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite/80 via-anthracite/30 to-anthracite/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-4 pb-8 sm:px-6">
          <span className="rounded-full bg-securite px-3 py-1 font-title text-xs font-bold text-white">
            {article.tag}
          </span>
          <h1 className="mt-4 font-title text-2xl font-extrabold leading-tight text-white sm:text-4xl">
            {article.titre}
          </h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-white/80">
            <span>{article.date}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {article.lecture} de lecture
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-title text-sm font-bold text-foret hover:text-securite"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Retour au blog
        </Link>

        <div className="prose prose-lg mt-8 max-w-none leading-relaxed text-anthracite/80">
          {paragraphes.map((p, i) => (
            <p key={i} className="mt-5 first:mt-0">
              {p.split("**").map((part, j) =>
                j % 2 === 1 ? (
                  <strong key={j} className="font-title text-foret">
                    {part}
                  </strong>
                ) : (
                  part
                )
              )}
            </p>
          ))}
        </div>

        {autres.length > 0 && (
          <div className="mt-16 border-t border-foret/10 pt-10">
            <h2 className="font-title text-xl font-bold text-foret">
              Vous aimerez aussi
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {autres.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="flex gap-4 rounded-xl border border-foret/10 bg-white p-4 transition-shadow hover:shadow-md"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image src={a.image} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-title text-sm font-bold leading-snug text-foret">
                      {a.titre}
                    </p>
                    <p className="mt-1 text-xs text-anthracite/60">{a.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-foret px-6 py-8 text-center text-white sm:px-10">
          <p className="font-title text-lg font-bold">
            Un arbre à faire élaguer ou abattre ?
          </p>
          <p className="mt-1 text-white/80">Devis gratuit sous 24h.</p>
          <Link
            href="/#devis"
            className="mt-5 inline-block rounded-full bg-securite px-6 py-3 font-title text-sm font-bold text-white transition-colors hover:bg-securite-fonce"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </main>
  );
}
