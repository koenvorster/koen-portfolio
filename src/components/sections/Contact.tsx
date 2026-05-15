'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GitBranch, Link as LinkIcon, Mail, MapPin, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/cn';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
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
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-main mb-4"
          >
            Get In Touch
          </motion.h2>
          <div className="h-1 w-20 bg-accent mx-auto rounded-full" />
          <p className="text-text-muted mt-6 max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential collaborations? 
            Feel free to reach out using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Left: contact info — col-span-2 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-text-main mb-2">Let&apos;s work together</h3>
              <p className="text-text-muted leading-relaxed">
                Whether you have a project in mind, a question, or just want to say hi — my inbox is open.
              </p>
            </div>
            <div className="space-y-4">
              <a href="mailto:koen@vorsters.dev" className="flex items-center gap-3 text-text-muted hover:text-accent transition-colors group">
                <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">koen@vorsters.dev</span>
              </a>
              <div className="flex items-center gap-3 text-text-muted">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">Belgium — Remote worldwide</span>
              </div>
              <div className="flex items-center gap-3 text-text-muted">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-sm">Usually responds within 24h</span>
              </div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-text-muted/10">
              <a href="https://github.com/koenvorsters" target="_blank" rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-lg bg-text-main/5 text-text-muted hover:text-accent hover:bg-accent/5 transition-all">
                <GitBranch className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/koenvorsters" target="_blank" rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-lg bg-text-main/5 text-text-muted hover:text-accent hover:bg-accent/5 transition-all">
                <LinkIcon className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right: form — col-span-3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-secondary border border-text-muted/10 rounded-2xl p-8 shadow-sm"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-text-main mb-2">Name</label>
                  <input
                    id="contact-name"
                    {...register('name')}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl bg-text-main/5 border border-text-muted/10 focus:border-accent/50 focus:ring-0 transition-all text-text-main outline-none",
                      errors.name && "border-red-500/50"
                    )}
                    placeholder="Your Name"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-text-main mb-2">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl bg-text-main/5 border border-text-muted/10 focus:border-accent/50 focus:ring-0 transition-all text-text-main outline-none",
                      errors.email && "border-red-500/50"
                    )}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-semibold text-text-main mb-2">Subject</label>
                <input
                  id="contact-subject"
                  {...register('subject')}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl bg-text-main/5 border border-text-muted/10 focus:border-accent/50 focus:ring-0 transition-all text-text-main outline-none",
                    errors.subject && "border-red-500/50"
                  )}
                  placeholder="What is this about?"
                />
                {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-text-main mb-2">Message</label>
                <textarea
                  id="contact-message"
                  {...register('message')}
                  rows={5}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl bg-text-main/5 border border-text-muted/10 focus:border-accent/50 focus:ring-0 transition-all text-text-main outline-none resize-none",
                    errors.message && "border-red-500/50"
                  )}
                  placeholder="Your message details..."
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
              </div>

              <div className="flex flex-col items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-12 py-4 rounded-xl bg-text-main text-secondary font-bold hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-all flex items-center justify-center gap-2 shadow-xl shadow-text-main/10"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-center gap-2 text-green-600 font-medium"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Your message has been sent successfully!
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-center gap-2 text-red-500 font-medium"
                  >
                    <AlertCircle className="w-5 h-5" />
                    Oops! Something went wrong. Please try again later.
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
