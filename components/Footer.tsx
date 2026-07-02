"use client";

import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, TreePine } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/lib/data";
import { sectionHref } from "@/lib/nav";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const linkHref = (href: string) =>
    href.startsWith("#") ? sectionHref(href as `#${string}`, isHome) : href;

  return (
    <footer className="bg-foret-fonce py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marque */}
          <div>
            <p className="flex items-center gap-2 font-title text-xl font-extrabold">
              <TreePine className="h-6 w-6 text-securite" aria-hidden />
              Landais Cordiste &amp; Élagueur
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              Élagage, abattage et travaux en hauteur à {CONTACT.ville} et
              dans un rayon de 50 km.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Pied de page">
            <p className="font-title text-sm font-bold uppercase tracking-widest text-white/60">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={linkHref(l.href)} className="text-white/80 hover:text-securite">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={linkHref("#devis")} className="text-white/80 hover:text-securite">
                  Devis gratuit
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="font-title text-sm font-bold uppercase tracking-widest text-white/60">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 text-white/80 hover:text-securite"
                >
                  <Phone className="h-4 w-4 text-securite" aria-hidden />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 break-all text-white/80 hover:text-securite"
                >
                  <Mail className="h-4 w-4 shrink-0 text-securite" aria-hidden />
                  {CONTACT.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/80">
                <MapPin className="h-4 w-4 text-securite" aria-hidden />
                {CONTACT.ville}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Landais Cordiste &amp; Élagueur —
            Tous droits réservés
          </p>
          <a href="#" className="hover:text-white/80">
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  );
}
