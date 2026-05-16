'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GitBranch, Link as LinkIcon, Mail, MapPin, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/cn';
import { BLUR_PLACEHOLDERS } from '@/lib/blur-placeholders';
import { useLocale } from '@/components/common/LocaleProvider';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

const contactShowcaseImage = '/ai-systeem-architectuur.png';
const googleMapsEmbedUrl = 'https://www.google.com/maps?q=Belgium&z=7&output=embed';

export const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const { copy, locale } = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const contactSchema = z.object({
    name: z.string().min(2, { message: copy.contact.nameError }),
    email: z.string().email({ message: copy.contact.emailError }),
    subject: z.string().min(5, { message: copy.contact.subjectError }),
    message: z.string().min(10, { message: copy.contact.messageError }),
    website: z.string().optional(),
  });

  const [activeTopic, setActiveTopic] = useState('');

  const quickTopics = locale === 'nl'
    ? ['AI Consultancy', 'Project Idee', 'Samenwerking', 'Vraag']
    : ['AI Consultancy', 'Project Idea', 'Collaboration', 'Question'];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      website: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-label={locale === 'nl' ? 'Contactinformatie en berichtformulier' : 'Contact information and message form'} className="py-3xl px-sm sm:px-md lg:px-lg bg-secondary-light dark:bg-secondary-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-3xl">
          <motion.h2
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark mb-lg"
          >
            {copy.contact.title}
          </motion.h2>
          <div className="h-1 w-20 bg-accent-light dark:bg-accent-dark mx-auto rounded-full" />
          <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mt-lg max-w-2xl mx-auto">
            {copy.contact.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3xl max-w-6xl mx-auto">
          {/* Left: contact info — col-span-2 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-lg"
          >
            <div>
              <h3 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark mb-sm">
                {copy.contact.sideTitle}
              </h3>
              <p className="text-body text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                {copy.contact.sideDescription}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark shadow-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={contactShowcaseImage}
                  alt="Architectuur en AI systeemvisualisatie"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  placeholder="blur"
                  blurDataURL={BLUR_PLACEHOLDERS.aiSysteem}
                />
              </div>
              <div className="space-y-sm p-md">
                <p className="text-small font-semibold uppercase tracking-[0.2em] text-accent-light dark:text-accent-dark">
                  {copy.contact.architectureLabel}
                </p>
                <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                  {copy.contact.architectureDescription}
                </p>
              </div>
            </div>

            <div className="space-y-md">
              <a
                href="mailto:koen@vorsters.dev"
                className="flex items-center gap-md text-text-secondary-light dark:text-text-secondary-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors group focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark rounded-lg p-sm -m-sm"
              >
                <div className="p-sm rounded-lg bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-small">koen@vorsters.dev</span>
              </a>
              <div className="flex items-center gap-md text-text-secondary-light dark:text-text-secondary-dark">
                <div className="p-sm rounded-lg bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-small">{copy.contact.remote}</span>
              </div>
              <div className="flex items-center gap-md text-text-secondary-light dark:text-text-secondary-dark">
                <div className="p-sm rounded-lg bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-small">{copy.contact.responseTime}</span>
              </div>
              <div className="flex items-center gap-sm pt-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-status-success" />
                </span>
                <span className="text-small font-medium text-status-success">
                  {locale === 'nl' ? 'Beschikbaar voor nieuwe projecten' : 'Available for new projects'}
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark shadow-md">
              <div className="border-b border-border-light px-md py-sm dark:border-border-dark">
                <h4 className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                  {copy.contact.locationTitle}
                </h4>
                <p className="text-small text-text-secondary-light dark:text-text-secondary-dark">
                  {copy.contact.locationDescription}
                </p>
              </div>
              <iframe
                title={locale === 'nl' ? 'Google Maps locatie van Koen Vorsters' : 'Google Maps location of Koen Vorsters'}
                src={googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>

            <div className="flex gap-sm pt-md border-t border-border-light dark:border-border-dark">
              <a
                href="https://github.com/koenvorsters"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-md rounded-lg bg-text-primary-light/5 dark:bg-text-primary-dark/5 text-text-secondary-light dark:text-text-secondary-dark hover:text-accent-light dark:hover:text-accent-dark hover:bg-accent-light/5 dark:hover:bg-accent-dark/5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark"
              >
                <GitBranch className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/koenvorsters"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-md rounded-lg bg-text-primary-light/5 dark:bg-text-primary-dark/5 text-text-secondary-light dark:text-text-secondary-dark hover:text-accent-light dark:hover:text-accent-dark hover:bg-accent-light/5 dark:hover:bg-accent-dark/5 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark"
              >
                <LinkIcon className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right: form — col-span-3 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.95 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-bg-tertiary-light dark:bg-bg-tertiary-dark border border-border-light dark:border-border-dark rounded-2xl p-lg sm:p-2xl shadow-lg"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-lg">
              <div className="mb-lg">
                <h3 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
                  {locale === 'nl' ? 'Stuur een bericht' : 'Send a message'}
                </h3>
                <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mt-sm">
                  {locale === 'nl' ? 'Ik reageer gewoonlijk binnen 24 uur.' : 'I usually respond within 24 hours.'}
                </p>
              </div>

              <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div>
                  <label htmlFor="contact-name" className="block text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
                    {copy.contact.name}
                  </label>
                  <input
                    id="contact-name"
                    {...register('name')}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={cn(
                      'w-full px-md py-md rounded-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark border border-border-light dark:border-border-dark focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark focus:border-accent-light dark:focus:border-accent-dark transition-all text-text-primary-light dark:text-text-primary-dark outline-none',
                      errors.name && 'border-status-error focus:ring-status-error'
                    )}
                    placeholder={copy.contact.namePlaceholder}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-sm text-small text-status-error">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
                    {copy.contact.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={cn(
                      'w-full px-md py-md rounded-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark border border-border-light dark:border-border-dark focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark focus:border-accent-light dark:focus:border-accent-dark transition-all text-text-primary-light dark:text-text-primary-dark outline-none',
                      errors.email && 'border-status-error focus:ring-status-error'
                    )}
                    placeholder={copy.contact.emailPlaceholder}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-sm text-small text-status-error">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
                  {locale === 'nl' ? 'Wat kan ik voor je doen?' : 'How can I help?'}
                </p>
                <div className="flex flex-wrap gap-sm">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => { setValue('subject', topic); setActiveTopic(topic); }}
                      className={cn(
                        'px-md py-sm rounded-full text-small font-medium border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark',
                        activeTopic === topic
                          ? 'bg-accent-light dark:bg-accent-dark text-white border-accent-light dark:border-accent-dark shadow-sm'
                          : 'bg-transparent border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:border-accent-light dark:hover:border-accent-dark hover:text-accent-light dark:hover:text-accent-dark'
                      )}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
                  {copy.contact.subject}
                </label>
                <input
                  id="contact-subject"
                  {...register('subject')}
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={cn(
                    'w-full px-md py-md rounded-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark border border-border-light dark:border-border-dark focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark focus:border-accent-light dark:focus:border-accent-dark transition-all text-text-primary-light dark:text-text-primary-dark outline-none',
                    errors.subject && 'border-status-error focus:ring-status-error'
                  )}
                  placeholder={copy.contact.subjectPlaceholder}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-sm text-small text-status-error">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
                  {copy.contact.message}
                </label>
                <textarea
                  id="contact-message"
                  {...register('message')}
                  rows={5}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={cn(
                    'w-full px-md py-md rounded-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark border border-border-light dark:border-border-dark focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark focus:border-accent-light dark:focus:border-accent-dark transition-all text-text-primary-light dark:text-text-primary-dark outline-none resize-none',
                    errors.message && 'border-status-error focus:ring-status-error'
                  )}
                  placeholder={copy.contact.messagePlaceholder}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-sm text-small text-status-error">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-start pt-md">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-2xl py-md rounded-lg bg-gradient-to-r from-accent-light to-indigo-600 dark:from-accent-dark dark:to-indigo-400 text-white font-bold hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark flex items-center justify-center gap-md shadow-md"
                >
                  {isSubmitting ? copy.contact.sending : copy.contact.send}
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className="mt-lg flex items-center gap-sm text-status-success font-medium"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    {copy.contact.success}
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    aria-live="assertive"
                    className="mt-lg flex items-center gap-sm text-status-error font-medium"
                  >
                    <AlertCircle className="w-5 h-5" />
                    {copy.contact.error}
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
