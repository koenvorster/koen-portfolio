'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Mail, MapPin, FileText } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { BLUR_PLACEHOLDERS } from '@/lib/blur-placeholders';
import { useLocale } from '@/components/common/LocaleProvider';
import { getLocalizedPath } from '@/lib/locale-routing';

export const HeroClient = () => {
  const prefersReducedMotion = useReducedMotion();
  const heroShowcaseImage = '/koen-ai-portrait.png';
  const { copy, locale } = useLocale();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4 },
        },
      };

  return (
    <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(320px,520px)] lg:gap-3xl">
      <div className="text-center lg:text-left">
        {/* Profile Image */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-lg h-28 w-28 overflow-hidden rounded-2xl shadow-lg ring-2 ring-accent-light dark:ring-accent-dark lg:mx-0 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-shadow"
        >
          <Image
            src="/profile.png"
            alt="Koen Vorsters"
            width={112}
            height={112}
            className="h-full w-full object-cover object-top"
            priority
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDERS.profile}
          />
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-lg"
        >
          <span className="inline-flex items-center rounded-full border border-accent-light/20 bg-accent-light/10 px-md py-sm text-small font-medium text-accent-light dark:border-accent-dark/20 dark:bg-accent-dark/10 dark:text-accent-dark">
            <MapPin className="mr-2 h-4 w-4" /> {copy.hero.availability}
          </span>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-md"
        >
          <motion.h1
            variants={itemVariants}
            className="text-display-sm font-bold leading-tight tracking-tight sm:text-display md:text-display-lg"
          >
            {copy.hero.intro}{' '}
            <span className="bg-gradient-to-r from-accent-light via-blue-500 to-indigo-600 bg-clip-text text-transparent dark:from-accent-dark dark:via-blue-400 dark:to-indigo-500">
              Koen Vorsters
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-heading-2 font-semibold text-text-secondary-light dark:text-text-secondary-dark"
          >
            {copy.hero.role}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-2xl text-body-lg leading-relaxed text-text-secondary-light dark:text-text-secondary-dark lg:mx-0"
          >
            {copy.hero.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center gap-md pt-md sm:flex-row lg:justify-start"
          >
            <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={`${getLocalizedPath('/', locale)}#projects`}
                className="inline-flex items-center justify-center rounded-lg bg-text-primary-light px-lg py-md font-bold text-secondary-light shadow-lg transition-shadow duration-200 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent-light focus:ring-offset-2 dark:bg-text-primary-dark dark:text-secondary-dark dark:focus:ring-accent-dark dark:focus:ring-offset-secondary-dark"
              >
                {copy.hero.primaryCta} <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
            <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={`${getLocalizedPath('/', locale)}#contact`}
                className="inline-flex items-center justify-center rounded-lg border border-text-muted-light bg-secondary-light px-lg py-md font-bold text-text-primary-light transition-colors duration-200 hover:bg-text-primary-light/5 focus:outline-none focus:ring-2 focus:ring-accent-light focus:ring-offset-2 dark:border-text-muted-dark dark:bg-secondary-dark dark:text-text-primary-dark dark:hover:bg-text-primary-dark/5 dark:focus:ring-accent-dark dark:focus:ring-offset-secondary-dark"
              >
                {copy.hero.secondaryCta} <Mail className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
            <Link
              href={getLocalizedPath('/cv', locale)}
              className="inline-flex items-center justify-center gap-sm text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark rounded px-sm sm:self-center"
            >
              <FileText className="h-4 w-4" />
              {locale === 'nl' ? 'Bekijk mijn CV' : 'View my CV'}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.15 }}
        className="relative"
      >
        <div className="overflow-hidden rounded-[2rem] border border-border-light bg-secondary-light shadow-2xl dark:border-border-dark dark:bg-secondary-dark">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={heroShowcaseImage}
              alt="Koen Vorsters — AI Builder"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDERS.projectShowcase}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary-light/35 via-transparent to-transparent dark:from-secondary-dark/50" />
          </div>

          <div className="grid gap-md p-lg sm:grid-cols-3">
            <div>
              <p className="text-small font-semibold uppercase tracking-[0.2em] text-accent-light dark:text-accent-dark">
                {copy.hero.featureLabels[0]}
              </p>
              <p className="mt-sm text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                {copy.hero.featureDescriptions[0]}
              </p>
            </div>
            <div>
              <p className="text-small font-semibold uppercase tracking-[0.2em] text-accent-light dark:text-accent-dark">
                {copy.hero.featureLabels[1]}
              </p>
              <p className="mt-sm text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                {copy.hero.featureDescriptions[1]}
              </p>
            </div>
            <div>
              <p className="text-small font-semibold uppercase tracking-[0.2em] text-accent-light dark:text-accent-dark">
                {copy.hero.featureLabels[2]}
              </p>
              <p className="mt-sm text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                {copy.hero.featureDescriptions[2]}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
