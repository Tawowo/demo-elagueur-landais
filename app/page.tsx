import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Urgence from "@/components/Urgence";
import Services from "@/components/Services";
import Pourquoi from "@/components/Pourquoi";
import Zone from "@/components/Zone";
import Realisations from "@/components/Realisations";
import Temoignages from "@/components/Temoignages";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Urgence />
        <Services />
        <Pourquoi />
        <Zone />
        <Realisations />
        <Temoignages />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
