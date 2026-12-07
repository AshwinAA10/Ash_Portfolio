import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { WhatIDo } from "@/components/WhatIDo";
import { SelectedWork } from "@/components/SelectedWork";
import { TechStack } from "@/components/TechStack";
import { ExperienceEducation } from "@/components/ExperienceEducation";
import { ExploringBeyond } from "@/components/ExploringBeyond";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <WhatIDo />
      <SelectedWork />
      <TechStack />
      <ExperienceEducation />
      <ExploringBeyond />
      <Testimonials />
      <Contact />
    </main>
  );
}
