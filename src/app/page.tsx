import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { AboutAndSkills } from "@/components/sections/AboutAndSkills";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { Contact } from "@/components/sections/Contact";

export const revalidate = 3600;

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <AboutAndSkills />
      <Projects />
      <LatestPosts />
      <Contact />
    </div>
  );
}
