import { Background } from "@/components/layout/background";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Testimonials } from "@/components/sections/testimonials";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { SectionDivider } from "@/components/ui/section-divider";

export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <SectionDivider side="right" />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider side="left" />
        <Projects />
        <SectionDivider side="left" />
        <Certifications />
        <SectionDivider side="left" />
        <Experience />
        <SectionDivider />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
