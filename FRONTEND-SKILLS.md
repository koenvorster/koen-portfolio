# ⭐ Portfolio Skills - Frontend Specialist

**Agent Role**: Frontend component development, React patterns, Tailwind CSS, performance optimization

---

## 🎯 Core Competencies

### Frontend Components
**Pattern**: Building reusable, accessible React components

**Key Skills**:
- Functional component architecture
- React hooks (useState, useEffect, useContext, custom hooks)
- Props validation & TypeScript interfaces
- Component composition & DRY principles
- Conditional rendering patterns
- List rendering optimization

**Common Components**:
```typescript
// Button component (reusable, typed, accessible)
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded transition-colors';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    ghost: 'text-gray-700 hover:bg-gray-100',
  };
  
  return (
    <button
      className={`${baseStyles} ${variants[variant]}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  );
};
```

---

### Tailwind CSS Mastery
**Pattern**: Efficient, maintainable Tailwind implementations

**Key Skills**:
- Utility-first CSS architecture
- Design token extraction
- Responsive patterns (`md:`, `lg:`, etc.)
- Dark mode implementation
- Custom Tailwind config
- Performance optimization (PurgeCSS)

**Best Practices**:
- ✅ Extract repeated classes into components
- ✅ Use CSS Grid & Flexbox for layouts
- ✅ Responsive mobile-first (`min-width` approach)
- ✅ Consistent spacing (`space-y`, `gap`)
- ✅ Custom colors from config, not hardcoded
- ✅ DRY: `@apply` for complex utilities

**Example - Responsive Grid**:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {projects.map(project => (
    <ProjectCard key={project.id} project={project} />
  ))}
</div>
```

---

### Next.js Optimization
**Pattern**: Leveraging Next.js for performance & SEO

**Key Skills**:
- Image optimization (Next Image component)
- Dynamic imports for code splitting
- Static generation (SSG) vs. server rendering
- Route prefetching
- Metadata & open graph tags

**Performance Techniques**:

1. **Image Optimization**
```typescript
import Image from 'next/image';

interface ProjectCardProps {
  project: { image: string; title: string };
}

export function ProjectCard({ project }: ProjectCardProps) { return (
  <Image
    src={project.image}
    alt={project.title}
    width={400}
    height={300}
    priority={false}
    loading="lazy"
  />
);
```

2. **Code Splitting**
```typescript
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading chart...</div>,
});
```

3. **Route Prefetching**
```typescript
import Link from 'next/link';

export const Nav = () => (
  <Link href="/projects" prefetch={true}>
    Projects
  </Link>
);
```

---

### Animation & Interactions
**Pattern**: Smooth, performant animations with Framer Motion

**Key Skills**:
- Framer Motion fundamentals
- Page transitions
- Scroll animations
- Hover effects
- Loading states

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
