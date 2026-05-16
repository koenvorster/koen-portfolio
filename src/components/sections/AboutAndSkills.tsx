import { AboutAndSkillsClient } from '@/components/sections/AboutAndSkillsClient';

export const AboutAndSkills = () => {
  return (
    <section id="about" aria-label="About me and professional skills" className="py-3xl px-sm sm:px-md lg:px-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark">
        <div className="max-w-6xl mx-auto">
        <AboutAndSkillsClient />
      </div>
    </section>
  );
};

