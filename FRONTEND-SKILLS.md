# Frontend Skills — Koen Vorsters Portfolio

**Stack**: Next.js 16.2.6 (Turbopack) · TypeScript strict · Tailwind CSS · Framer Motion · App Router

---

## Core Component Patterns

### Correct Component Anatomie

```typescript
// ✅ Correct: plain function, typed props, server component default
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  onClick,
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-lg font-semibold transition-colors';
  const variants = {
    primary:   'bg-accent-light dark:bg-accent-dark text-white hover:opacity-90',
    secondary: 'bg-bg-tertiary-light dark:bg-bg-tertiary-dark text-text-primary-light dark:text-text-primary-dark',
    ghost:     'text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-secondary-light dark:hover:bg-bg-secondary-dark',
  };
  const sizes = {
    sm: 'px-sm py-xs text-body-sm',
    md: 'px-md py-sm text-body',
    lg: 'px-lg py-md text-body-lg',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]}`}
      disabled={isLoading}
      onClick={onClick}
    >
      {isLoading ? <span aria-live="polite">Loading…</span> : children}
    </button>
  );
}

// ❌ Verboden patronen
export const Button: React.FC<ButtonProps> = () => {};    // React.FC verboden
import React from 'react';                               // niet nodig
<button className="bg-blue-500">                          // hardcoded kleur
```

---

## Bilingual System (Server + Client)

```typescript
// Server Component — altijd async, altijd getServerLocale()
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';

export async function HeroSection() {
  const locale = await getServerLocale(); // 'nl' | 'en'
  const copy = getSiteCopy(locale);
  return (
    <section aria-label={copy.hero.ariaLabel}>
      <h1>{copy.hero.title}</h1>
      <p>{copy.hero.subtitle}</p>
    </section>
  );
}

// Client Component — useLocale hook
'use client';
import { useLocale } from '@/components/common/LocaleProvider';

export function LanguageSwitcher() {
  const { locale, toggleLocale, copy } = useLocale();
  return (
    <button onClick={toggleLocale} aria-label={copy.nav.switchLanguage}>
      {locale === 'nl' ? 'EN' : 'NL'}
    </button>
  );
}

// Gelokaliseerde content ophalen
import { getLocalizedProjects } from '@/content/projects';
import { getAiPageContent }    from '@/content/ai';

const projects = getLocalizedProjects(locale);
const aiContent = getAiPageContent(locale);
```

---

## Next.js 16 App Router Patterns

### Server vs. Client Component beslismatrix

| Scenario | Server Component | Client Component |
|----------|-----------------|------------------|
| Data fetching | ✅ default | ❌ fetch in useEffect |
| Static content | ✅ default | ❌ |
| Event handlers | ❌ | ✅ `'use client'` |
| useState/useEffect | ❌ | ✅ `'use client'` |
| Framer Motion hooks | ❌ | ✅ `'use client'` |
| useLocale / useRouter | ❌ | ✅ `'use client'` |
| Browser APIs | ❌ | ✅ `'use client'` |

```typescript
// Server: async data fetching
export async function ProjectsSection() {
  const locale = await getServerLocale();
  const projects = getLocalizedProjects(locale);
  const repos = await getPinnedRepos(); // server-side fetch
  return <ProjectsClient projects={projects} repos={repos} />;
}

// Client: interactiviteit (filtering, animaties)
'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export function ProjectsClient({ projects, repos }: ProjectsClientProps) {
  const [filter, setFilter] = useState<string>('all');
  const prefersReduced = useReducedMotion();
  // ...
}

// Zware componenten lazy-laden
import dynamic from 'next/dynamic';
const AiWorkshopDiagram = dynamic(
  () => import('@/components/ui/AiWorkshopDiagram').then(m => m.AiWorkshopDiagram),
  { loading: () => <div className="h-64 animate-pulse rounded-2xl bg-bg-tertiary-light dark:bg-bg-tertiary-dark" /> }
);
```

---

## Dark Mode Token Patroon

```typescript
// ✅ Altijd paired light/dark via `dark:` prefix
<section className="bg-bg-secondary-light dark:bg-bg-secondary-dark">
  <h2 className="text-text-primary-light dark:text-text-primary-dark text-heading-2">
    {title}
  </h2>
  <p className="text-text-secondary-light dark:text-text-secondary-dark text-body">
    {description}
  </p>
  <span className="text-accent-light dark:text-accent-dark">
    {label}
  </span>
  <div className="border border-border-light dark:border-border-dark rounded-xl">
    {children}
  </div>
</section>
```

---

## Next/Image — Verplicht voor alle afbeeldingen

```typescript
import Image from 'next/image';

// ✅ next/image met vereiste props
<Image
  src={project.imageUrl}
  alt={project.title}         // altijd beschrijvend alt
  width={1200}
  height={630}
  className="object-cover rounded-2xl"
  sizes="(max-width: 768px) 100vw, 50vw"
  priority={isAboveFold}      // true enkel voor LCP element
/>

// ❌ Nooit plain <img>
<img src={project.image} alt=""> // WCAG overtreding + geen optimalisatie
```

---

## Framer Motion — Reduced Motion Verplicht

```typescript
'use client';
import { motion, useReducedMotion } from 'framer-motion';

export function AnimatedCard({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  const variants = prefersReduced
    ? { hidden: {}, visible: {} }                            // geen animatie
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

// Stagger — max 0.1s per item
const container = {
  visible: { transition: { staggerChildren: 0.08 } },
};
```

---

## Performance Budgets

| Metric | Target | Maximum |
|--------|--------|--------|
| LCP | < 2.0s | < 2.5s |
| CLS | 0.0 | < 0.1 |
| TBT | < 100ms | < 200ms |
| Bundle | < 150KB gzip | < 200KB gzip |

```typescript
// Route-based code splitting (automatisch in App Router)
// Zware componenten enkel lazy-laden indien > 20KB
const Chart = dynamic(() => import('./Chart'), { ssr: false });
```

---

## Responsive Patterns

```typescript
// Mobile-first: base → sm: → md: → lg:
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-sm lg:gap-md">
  {items.map(item => (
    <article key={item.id} className="rounded-2xl p-md border border-border-light dark:border-border-dark">
      <h3 className="text-heading-3 text-text-primary-light dark:text-text-primary-dark">{item.title}</h3>
      <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{item.description}</p>
    </article>
  ))}
</div>
```

---

## Accessibility (WCAG 2.1 AA — Gate C)

```typescript
// ✅ Verplichte patronen
<main>                                    // één per pagina
<section aria-label="Featured Projects">  // beschrijvende label
<nav aria-label="Main Navigation">        // onderscheid nav elementen
<h1>Koen Vorsters</h1>                    // één h1 per pagina
<button type="button" aria-label="Close menu"> // expliciet type + aria
{errors.email && (
  <span role="alert">{errors.email.message}</span>  // foutmelding via role
)}
```

**Example - Scroll Animation**:
```typescript
import { useScroll, useTransform, motion } from 'framer-motion';

export const ScrollSection = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div style={{ opacity }}>
      <h2>Animated on scroll</h2>
    </motion.div>
  );
};
```

---

### Form Handling
**Pattern**: Type-safe, accessible form components

**Key Skills**:
- React Hook Form integration
- Client-side validation
- Error handling & display
- Loading states
- Accessibility (ARIA labels)

**Example - Contact Form**:
```typescript
import { useForm } from 'react-hook-form';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export const ContactForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await emailjs.send('service', 'template', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('name', { required: 'Name required' })}
        placeholder="Your name"
        aria-label="Full name"
      />
      {errors.name && <span role="alert">{errors.name.message}</span>}
      
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
};
```

---

### Performance Optimization
**Pattern**: Achieving Lighthouse >95 scores

**Key Skills**:
- Code splitting & lazy loading
- Image optimization
- Bundle size analysis
- React re-render optimization
- Caching strategies

**Checklist**:
- [ ] Images use Next Image with proper dimensions
- [ ] Heavy components use dynamic imports
- [ ] React.memo for expensive components
- [ ] useCallback for stable function references
- [ ] Useless re-renders eliminated
- [ ] Bundle size < 200KB (gzip)
- [ ] Lighthouse Performance >95

---

## 🚀 Recommended Workflow

1. **Component Design** → Create interfaces, define props
2. **TypeScript First** → Write types before implementation
3. **Tailwind Styling** → Use utility classes only
4. **Accessibility** → Add ARIA labels, semantic HTML
5. **Responsiveness** → Test mobile, tablet, desktop
6. **Performance** → Optimize images, lazy load
7. **Animation** → Add Framer Motion effects
8. **Testing** → Component render & interaction tests

---

## 📋 Common Gotchas

❌ **Problem**: Inline CSS in className
✅ **Solution**: Extract to Tailwind config or component styles

❌ **Problem**: Hardcoded colors
✅ **Solution**: Use design tokens from tailwind.config.js

❌ **Problem**: Large images not optimized
✅ **Solution**: Use Next Image, add width/height

❌ **Problem**: All components imported upfront
✅ **Solution**: Use dynamic imports for heavy components

❌ **Problem**: No mobile considerations
✅ **Solution**: Design mobile-first, test all breakpoints

---

## ✨ Success Indicators

- ✅ All components typed with TypeScript
- ✅ No inline CSS, only Tailwind
- ✅ Responsive design verified
- ✅ Lighthouse >95 score
- ✅ WCAG 2.1 AA compliant
- ✅ Animations smooth & purposeful
- ✅ Bundle size optimized

---

**Frontend Excellence = Happy Users 🎨**
