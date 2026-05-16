'use client';

import { useState } from 'react';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, { message: 'Naam moet minstens 2 tekens bevatten.' }),
  email: z.string().email({ message: 'Voer een geldig e-mailadres in.' }),
  subject: z.string().min(5, { message: 'Onderwerp moet minstens 5 tekens bevatten.' }),
  message: z.string().min(10, { message: 'Bericht moet minstens 10 tekens bevatten.' }),
  website: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type SubmitStatus = 'idle' | 'success' | 'error';

export interface UseContactFormReturn {
  form: UseFormReturn<ContactFormData>;
  isSubmitting: boolean;
  submitStatus: SubmitStatus;
  /** Submit the form — calls the /api/contact endpoint. */
  onSubmit: (data: ContactFormData) => Promise<void>;
  /** Reset both form state and status back to idle. */
  resetForm: () => void;
}

/**
 * Manages contact form state: validation via Zod, async submission to
 * `/api/contact`, and submit-status tracking ('idle' | 'success' | 'error').
 */
export function useContactForm(): UseContactFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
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
        form.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    form.reset();
    setSubmitStatus('idle');
  };

  return { form, isSubmitting, submitStatus, onSubmit, resetForm };
}
