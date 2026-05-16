import { Hero } from "@/components/sections/Hero";
import { AI } from "@/components/sections/AI";
import { Projects } from "@/components/sections/Projects";
import { AboutAndSkills } from "@/components/sections/AboutAndSkills";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Contact } from "@/components/sections/Contact";
import { Testimonials } from "@/components/sections/Testimonials";

export const revalidate = 3600;

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <AboutAndSkills />
      <AI />
      <Projects />
      <Testimonials />
      <LatestPosts />
      <Contact />
    </div>
  );
}
