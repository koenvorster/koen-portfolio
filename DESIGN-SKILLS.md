# 🎨 Portfolio Skills - Design & UX Specialist

**Agent Role**: Design system implementation, Tailwind theming, animations, visual consistency, UX patterns

---

## 🎯 Core Competencies

### Design System Architecture
**Pattern**: Building cohesive, scalable design systems

**Key Skills**:
- Color theory & palette creation
- Typography hierarchy
- Spacing systems (8px grid)
- Component variants
- Design tokens
- Accessibility-first design

**Design Tokens Structure**:
```typescript
// tailwind.config.js
export default {
  theme: {
    colors: {
      // Semantic colors
      'primary': '#000000',
      'secondary': '#FFFFFF',
      'accent': '#3B82F6',
      'text': {
        'primary': '#1F2937',
        'secondary': '#6B7280',
        'muted': '#9CA3AF',
      },
      'bg': {
        'primary': '#FFFFFF',
        'secondary': '#F9FAFB',
        'tertiary': '#F3F4F6',
      },
    },
    spacing: {
      'xs': '0.5rem',    // 8px
      'sm': '1rem',      // 16px
      'md': '1.5rem',    // 24px
      'lg': '2rem',      // 32px
      'xl': '3rem',      // 48px
    },
    typography: {
      'display': { fontSize: '2.5rem', fontWeight: '700' },
      'heading-1': { fontSize: '2rem', fontWeight: '700' },
      'heading-2': { fontSize: '1.5rem', fontWeight: '600' },
      'body': { fontSize: '1rem', fontWeight: '400' },
      'small': { fontSize: '0.875rem', fontWeight: '400' },
    },
  },
};
```

---

### Responsive Design Patterns
**Pattern**: Mobile-first, accessible responsive layouts

**Key Skills**:
- Mobile-first design approach
- Responsive breakpoints
- Fluid typography & spacing
- Flexible grid systems
- Touch-friendly interfaces

**Breakpoint Strategy**:
```
Mobile:  < 640px  (1 column)
Tablet:  640-1024px (2 columns)
Desktop: > 1024px  (3+ columns)
```

**Example - Responsive Hero**:
```jsx
<section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-8 py-12 md:py-24">
  <div className="flex flex-col justify-center">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
      Koen Vorsters
    </h1>
    <p className="text-lg md:text-xl text-gray-600 mt-4">
      Full-stack developer & designer
    </p>
  </div>
  <img
    src="/hero-image.jpg"
    alt="Hero"
    className="w-full h-auto rounded-lg object-cover"
  />
</section>
```

---

### Animation & Micro-interactions
**Pattern**: Purposeful, performant animations

**Key Skills**:
- Framer Motion API mastery
- Timing & easing functions
- Page transitions
- Scroll-triggered animations
- Loading states
- Accessibility in animations

**Animation Principles**:
- ✅ Duration: 200-400ms (quick interactions)
- ✅ Easing: ease-in-out (natural motion)
- ✅ Purpose: Enhance UX, guide attention
- ✅ Performance: Use `transform` & `opacity` only
- ✅ Accessibility: `prefers-reduced-motion` respected

**Example - Staggered Card Animation**:
```typescript
import { motion } from 'framer-motion';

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
