import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Exploring } from "@/components/portfolio/exploring";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Journey } from "@/components/portfolio/journey";
import { Navbar } from "@/components/portfolio/navbar";
import { ProductMindset } from "@/components/portfolio/product-mindset";
import { Projects } from "@/components/portfolio/projects";
import { Technologies } from "@/components/portfolio/technologies";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Technologies />
        <Exploring />
        <Journey />
        <ProductMindset />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
