import { About } from "@/components/portfolio/about";
import { Achievement } from "@/components/portfolio/achievement";
import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Exploring } from "@/components/portfolio/exploring";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Navbar } from "@/components/portfolio/navbar";
import { ProductMindset } from "@/components/portfolio/product-mindset";
import { Projects } from "@/components/portfolio/projects";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Achievement />
        <Projects />
        <About />
        <Experience />
        <Exploring />
        <ProductMindset />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
