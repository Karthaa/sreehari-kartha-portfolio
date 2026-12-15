import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Work } from "@/components/home/Work";
import { Skills } from "@/components/home/Skills";
import { Journey } from "@/components/home/Journey";
import { Research } from "@/components/home/Research";
import { Contact } from "@/components/home/Contact";
import { person } from "@/lib/person";

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Work />
      <Skills />
      <Journey />
      <Research />
      <Contact />
    </main>
  );
}
