"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, TreePine } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { sectionHref } from "@/lib/nav";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const linkHref = (href: string) =>
    href.startsWith("#") ? sectionHref(href as `#${string}`, isHome) : href;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-creme/95 shadow-md backdrop-blur-sm"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href={linkHref("#accueil")}
          className={`flex items-center gap-2 font-title text-lg font-extrabold tracking-tight transition-colors ${
            scrolled ? "text-foret" : "text-white"
          }`}
          aria-label="Landais Cordiste & Élagueur — retour à l'accueil"
        >
          <TreePine
            className={`h-6 w-6 ${scrolled ? "text-foret" : "text-white"}`}
            aria-hidden
          />
          Landais C&amp;E
        </a>

        {/* Liens desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={linkHref(link.href)}
              className={`text-sm font-medium transition-colors hover:text-securite ${
                scrolled ? "text-anthracite" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={linkHref("#devis")}
            className="rounded-full bg-securite px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-securite-fonce"
          >
            Devis gratuit
          </a>
        </div>

        {/* Hamburger mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${scrolled ? "text-anthracite" : "text-white"}`}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-creme shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={linkHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-anthracite hover:bg-vert-clair"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={linkHref("#devis")}
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-securite px-5 py-3 text-center text-base font-semibold text-white"
              >
                Devis gratuit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
