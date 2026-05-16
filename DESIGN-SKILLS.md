# Design Skills — Koen Vorsters Portfolio

**Stack**: Tailwind CSS · Framer Motion · WCAG 2.1 AA · `darkMode: 'class'`

---

## Design System — Token Referentie

> Het project gebruikt `darkMode: 'class'`. Alle tokens hebben `-light`/`-dark` varianten. Gebruik **altijd** het paar.

### Kleur Tokens

```typescript
// Achtergronden
'bg-bg-primary-light   dark:bg-bg-primary-dark'    // #FFFFFF / #0A0A0A
'bg-bg-secondary-light dark:bg-bg-secondary-dark'  // #F9FAFB / #111827
'bg-bg-tertiary-light  dark:bg-bg-tertiary-dark'   // #F3F4F6 / #1F2937
'bg-secondary-light    dark:bg-secondary-dark'     // #FFFFFF / #0A0A0A (card)

// Tekst
'text-text-primary-light   dark:text-text-primary-dark'    // #1F2937 / #F3F4F6
'text-text-secondary-light dark:text-text-secondary-dark'  // #6B7280 / #D1D5DB
'text-text-muted-light     dark:text-text-muted-dark'      // #9CA3AF / #9CA3AF

// Accent
'text-accent-light dark:text-accent-dark'  // #3B82F6 / #60A5FA
'bg-accent-light   dark:bg-accent-dark'    // #3B82F6 / #60A5FA

// Borders
'border-border-light dark:border-border-dark'  // #E5E7EB / #374151

// Status (geen dark variant)
'text-status-success'  // #16A34A
'text-status-error'    // #DC2626
'text-status-warning'  // #D97706
'text-status-info'     // #0EA5E9
```

### Spacing (8px grid)

```
xs=8px  sm=16px  md=24px  lg=32px  xl=48px  2xl=64px  3xl=96px
```

### Typography Token Namen (exact uit config)

```
display-lg  display  display-sm
heading-1   heading-2  heading-3  heading-4
body-lg     body       body-sm
small       caption
```

```typescript
// ✅ Correcte klasse namen
<h1 className="text-display font-bold">
<h2 className="text-heading-2 font-semibold">
<p  className="text-body">
<span className="text-body-sm">

// ❌ Verouderde/fout namen
<h1 className="text-h1">    // bestaat niet in config
<p  className="text-sm">    // is Tailwind default, niet semantic
```

---

## Responsive Patterns

```typescript
// Mobile-first grid
<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-sm lg:gap-md">
  {items.map(item => (
    <article
      key={item.id}
      className="rounded-2xl p-md bg-bg-secondary-light dark:bg-bg-secondary-dark border border-border-light dark:border-border-dark"
    >
      <h3 className="text-heading-3 text-text-primary-light dark:text-text-primary-dark">
        {item.title}
      </h3>
      <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
        {item.description}
      </p>
    </article>
  ))}
</section>
```

**Breakpoints**:
```
Mobile:  < 640px   (1 kolom, hamburger nav)
Tablet:  640-1024px (2 kolommen)
Desktop: > 1024px  (3+ kolommen, volledige lay-out)
```

---

## Animatie Patronen (Framer Motion)

```typescript
import { motion, useReducedMotion } from 'framer-motion';

// Stagger grid — altijd met reduced motion fallback
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const prefersReduced = useReducedMotion();

  const container = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
      };

  const item = prefersReduced
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

  return (
    <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {projects.map(p => (
        <motion.article key={p.id} variants={item}>
          <ProjectCard project={p} />
        </motion.article>
      ))}
    </motion.div>
  );
}
```

**Animatie Regels**:
- Duur: 200–400ms interacties, max 600ms page entries
- Enkel `opacity` en `transform` (GPU-composited → geen CLS)
- Stagger: max 0.08–0.1s per item
- **Altijd** `useReducedMotion()` fallback

---

## Kleur & Contrast

| Element | Min. Contrast | Token |
|---------|--------------|-------|
| Body tekst | 4.5:1 | `text-primary-light/dark` |
| Grote tekst (≥18pt bold) | 3:1 | OK met semantic tokens |
| UI componenten (border, icon) | 3:1 | Verplicht |
| Decoratief | geen eis | `text-muted-light/dark` |

```typescript
// ✅ Semantic, contrast-safe
<p className="text-text-primary-light dark:text-text-primary-dark">
<span className="text-text-secondary-light dark:text-text-secondary-dark">

// ❌ Hardcoded — nooit
<p className="text-gray-600">
<p className="text-[#6B7280]">
```

---

## Component Variant Systeem

```typescript
interface CardProps {
  variant?: 'default' | 'highlight' | 'minimal';
}

const variantStyles: Record<NonNullable<CardProps['variant']>, string> = {
  default:   'bg-bg-secondary-light dark:bg-bg-secondary-dark border border-border-light dark:border-border-dark',
  highlight: 'bg-accent-light/10 dark:bg-accent-dark/10 border-2 border-accent-light dark:border-accent-dark',
  minimal:   'border-0 bg-transparent',
};

export function Card({ variant = 'default', children }: CardProps & { children: React.ReactNode }) {
  return (
    <article className={`rounded-2xl p-md shadow-sm ${variantStyles[variant]}`}>
      {children}
    </article>
  );
}
```

---

## Gate B Checklist (Design Agent)

- [ ] Token consistentie — alle kleuren via semantic tokens, geen hardcoded hex
- [ ] Dark mode — alle elementen hebben `-light dark:[token]-dark` paar
- [ ] Typografie hiërarchie — `display` → `heading-1` → `heading-2` → `body`
- [ ] Spacing ritme — 8px grid (`xs/sm/md/lg/xl/2xl/3xl`)
- [ ] Contrast ≥ 4.5:1 op normale tekst
- [ ] Animaties: duur correct, geen layout shift (CLS = 0)
- [ ] Responsive: 375px / 768px / 1440px visueel acceptabel
- [ ] Hover/focus states zichtbaar en WCAG-conform
- [ ] Kleur nooit enige indicator (ook icoon of label)

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const ProjectGrid = ({ projects }) => (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
  >
    {projects.map(project => (
      <motion.div key={project.id} variants={itemVariants}>
        <ProjectCard project={project} />
      </motion.div>
    ))}
  </motion.div>
);
```

---

### Color & Contrast
**Pattern**: WCAG compliant, accessible color usage

**Key Skills**:
- Color harmony & psychology
- Contrast ratio calculations
- Colorblind-friendly palettes
- Dark mode implementation
- Semantic color usage

**Accessibility Checklist**:
- [ ] Text contrast: Minimum 4.5:1 (normal text)
- [ ] Large text contrast: Minimum 3:1
- [ ] Interactive elements: Clear hover/focus states
- [ ] Color not sole differentiator
- [ ] Test with colorblind simulator

**Example - Semantic Colors**:
```jsx
{/* Use semantic colors, not hardcoded values */}
<button className="bg-accent text-white hover:bg-accent-dark">
  Submit
</button>

<div className="text-text-primary bg-bg-secondary p-4">
  Important content
</div>

<span className="text-text-secondary">Muted text</span>
```

---

### Typography System
**Pattern**: Consistent, scalable typography

**Key Skills**:
- Font selection (readability, performance)
- Line height optimization
- Font scaling across breakpoints
- Hierarchy establishment
- Performance optimization

**Typography Config**:
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['Fira Code', 'monospace'],
    },
    fontSize: {
      'display-lg': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
      'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
      'h1': ['2rem', { lineHeight: '1.3', fontWeight: '700' }],
      'h2': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
      'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
      'sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      'xs': ['0.75rem', { lineHeight: '1.5', fontWeight: '400' }],
    },
  },
};
```

**Hierarchy Example**:
```jsx
<div>
  <h1 className="text-display font-bold">Main Title</h1>
  <h2 className="text-h2 font-semibold mt-6">Section Title</h2>
  <p className="text-body text-text-secondary mt-4">
    Body text with proper hierarchy and spacing.
  </p>
</div>
```

---

### Visual Consistency
**Pattern**: Component variants & design patterns

**Key Skills**:
- Component variant systems
- Consistent spacing patterns
- Icon & imagery guidelines
- Brand consistency
- Edge case handling

**Component Variants Pattern**:
```typescript
interface CardProps {
  variant?: 'default' | 'highlight' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  default: 'bg-bg-secondary border border-gray-200 shadow-sm',
  highlight: 'bg-accent bg-opacity-10 border-2 border-accent',
  minimal: 'border-0 shadow-none',
};

const sizeStyles = {
  sm: 'p-2 gap-2',
  md: 'p-4 gap-4',
  lg: 'p-6 gap-6',
};

export function Card({
  variant = 'default',
  size = 'md',
  children,
}: CardProps) {
  <div className={`rounded-lg ${variantStyles[variant]} ${sizeStyles[size]}`}>
    {children}
  </div>
);
```

---

### Dark Mode Implementation
**Pattern**: Seamless light/dark mode switching

**Key Skills**:
- CSS custom properties
- Tailwind dark mode
- System preference detection
- Theme persistence

**Implementation**:
```typescript
// Tailwind config
module.exports = {
  darkMode: 'class', // or 'media'
  theme: {
    colors: {
      text: {
        primary: 'light:text-gray-900 dark:text-gray-50',
        secondary: 'light:text-gray-600 dark:text-gray-400',
      },
      bg: {
        primary: 'light:bg-white dark:bg-gray-950',
        secondary: 'light:bg-gray-50 dark:bg-gray-900',
      },
    },
  },
};

// Theme toggle component
export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
};
```

---

### Performance & Optimization
**Pattern**: Design for performance

**Key Skills**:
- Image optimization
- CSS file size reduction
- Lazy loading design assets
- Animation performance
- Loading states & skeletons

**Performance Tips**:
- ✅ Optimize images: WEBP, multiple sizes, compression
- ✅ Use SVG for icons (scalable, small)
- ✅ Lazy load below-fold images
- ✅ Use CSS transforms for animations
- ✅ Minimal font file size
- ✅ Compress Tailwind output

---

## 🚀 Design Workflow

1. **Define Design Tokens** → Colors, typography, spacing
2. **Create Components** → Establish variants & states
3. **Build Layouts** → Responsive grid systems
4. **Add Animations** → Purpose-driven micro-interactions
5. **Test Accessibility** → Contrast, keyboard, screen readers
6. **Optimize** → Images, file size, performance
7. **Document** → Style guide, usage examples

---

## 📋 Design Checklist

- [ ] Color palette: 3-4 main colors + neutrals
- [ ] Typography: 6-8 scale with line heights
- [ ] Spacing: Consistent 8px base unit
- [ ] Responsive: Tested 3+ breakpoints
- [ ] Contrast: WCAG AA minimum 4.5:1
- [ ] Animations: Purposeful, <400ms duration
- [ ] Dark mode: Implemented & tested
- [ ] Performance: Lighthouse >95 all scores

---

## ✨ Success Indicators

- ✅ Cohesive visual identity across pages
- ✅ Seamless responsive experience
- ✅ Smooth, intentional animations
- ✅ WCAG 2.1 AA accessibility compliance
- ✅ Fast load times with optimized assets
- ✅ Professional, polished appearance

---

**Design Excellence = Beautiful & Functional 🎨**
