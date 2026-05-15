import { HeroClient } from '@/components/sections/HeroClient';

export const Hero = () => {
  return (
    <section className="relative min-h-[90svh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-52 sm:w-80 h-52 sm:h-80 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <HeroClient />
    </section>
  );
};
