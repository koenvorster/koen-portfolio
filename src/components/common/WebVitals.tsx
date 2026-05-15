'use client';

import { useReportWebVitals } from 'next/web-vitals';

/**
 * Reports Web Vitals metrics.
 * - Development: logs to console
 * - Production: extend this to send to your analytics endpoint
 */
export function WebVitals() {
  useReportWebVitals((metric) => {
    if (process.env.NODE_ENV === 'development') {
      const { name, value, rating } = metric;
      const emoji = rating === 'good' ? '✅' : rating === 'needs-improvement' ? '⚠️' : '❌';
      console.log(`${emoji} [Web Vital] ${name}: ${Math.round(value)}ms (${rating})`);
    }

    // Production: uncomment and configure your analytics provider
    // if (process.env.NODE_ENV === 'production') {
    //   sendToAnalytics(metric); // e.g. Vercel Analytics, Plausible, etc.
    // }
  });

  return null;
}
