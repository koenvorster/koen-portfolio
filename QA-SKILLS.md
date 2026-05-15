# 🧪 Portfolio Skills - QA & Performance Specialist

**Agent Role**: Testing, performance optimization, accessibility auditing, quality assurance

---

## 🎯 Core Competencies

### Lighthouse Performance Audit
**Pattern**: Achieving Lighthouse scores >95 across all categories

**Key Skills**:
- Performance metrics (FCP, LCP, CLS)
- SEO optimization
- Accessibility compliance (WCAG)
- Best practices enforcement
- Bundle size analysis

**Lighthouse Categories**:

1. **Performance (>95)**
   - First Contentful Paint (FCP): < 1.8s
   - Largest Contentful Paint (LCP): < 2.5s
   - Cumulative Layout Shift (CLS): < 0.1
   - Total Blocking Time (TBT): < 200ms
   - Speed Index: < 3.8s

2. **Accessibility (>95)**
   - WCAG 2.1 Level AA compliance
   - Color contrast: 4.5:1 minimum
   - Semantic HTML usage
   - ARIA labels & roles
   - Keyboard navigation

3. **Best Practices (>95)**
   - HTTPS enabled
   - No console errors/warnings
   - Updated dependencies
   - No deprecated APIs
   - Proper image dimensions

4. **SEO (>95)**
   - Meta tags present
   - Mobile-friendly
   - Structured data
   - Fast page load
   - Crawlable pages

**Audit Checklist**:
```bash
# Run Lighthouse locally
npm run lighthouse:audit

# Expected output:
# ✅ Performance: 96/100
# ✅ Accessibility: 98/100
# ✅ Best Practices: 96/100
# ✅ SEO: 100/100
```

---

### Accessibility (WCAG 2.1 AA)
**Pattern**: Building inclusive, accessible interfaces

**Key Skills**:
- Semantic HTML implementation
- ARIA attributes & roles
- Keyboard navigation
- Screen reader testing
- Color contrast compliance
- Focus management
- Form accessibility

**WCAG 2.1 AA Checklist**:

1. **Perceivable**
   - [ ] Text alternatives (alt text, captions)
   - [ ] Color contrast: 4.5:1 (normal), 3:1 (large)
   - [ ] Resizable text (up to 200%)
   - [ ] No flashing/seizure triggers

2. **Operable**
   - [ ] Keyboard accessible (Tab, Enter, Esc)
   - [ ] Visible focus indicators
   - [ ] No keyboard traps
   - [ ] Enough time for interactions

3. **Understandable**
   - [ ] Page purpose clear
   - [ ] Page title present
   - [ ] Consistent navigation
   - [ ] Error messages helpful

4. **Robust**
   - [ ] Valid HTML
   - [ ] Unique IDs (no duplicates)
   - [ ] Proper nesting
   - [ ] ARIA usage correct

**Accessibility Test Template**:
```typescript
describe('Accessibility: Homepage', () => {
  test('should have proper heading hierarchy', () => {
    render(<HomePage />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toBeInTheDocument();
  });

  test('should have visible focus indicators', () => {
    render(<Button>Submit</Button>);
    const button = screen.getByRole('button');
    userEvent.tab();
    expect(button).toHaveFocus();
  });

  test('should have proper color contrast', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });

  test('should be navigable with keyboard only', () => {
    render(<Navigation />);
    userEvent.tab();
    userEvent.tab();
    userEvent.keyboard('{Enter}');
    // Verify navigation occurred
  });
});
```

---

### Image Optimization
**Pattern**: Fast-loading, perfectly-scaled images

**Key Skills**:
- Image format selection (WebP, AVIF, PNG, JPG)
- Responsive images (multiple sizes)
- Lazy loading implementation
- Image compression
- CDN optimization

**Image Optimization Strategy**:

1. **Use Next Image Component**
```typescript
import Image from 'next/image';

export const ProjectCard = ({ project }) => (
  <div className="relative h-64 overflow-hidden rounded-lg">
    <Image
      src={project.image}
      alt={`${project.title} preview`}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="object-cover"
      priority={false}
      loading="lazy"
      quality={75} // Compress slightly
    />
  </div>
);
```

2. **Image Format Selection**
   - WebP: Modern browsers (smaller file size)
   - AVIF: Latest (even smaller)
   - JPG: Fallback (good for photos)
   - PNG: Transparency needed

3. **File Size Targets**
   - Hero image: < 200KB
   - Card images: < 100KB
   - Thumbnails: < 30KB

---

### Bundle Size Analysis
**Pattern**: Keeping JavaScript bundle lean

**Key Skills**:
- Dependency analysis
- Code splitting
- Tree shaking
- Dynamic imports
- Vendor optimization

**Bundle Audit Tools**:
```bash
# Analyze bundle composition
npm run analyze

# Check for duplicates
npm run bundle:check

# Watch for size increases
npm run bundle:watch
```

**Optimization Techniques**:

1. **Code Splitting**
```typescript
import dynamic from 'next/dynamic';

// Split heavy components
const HeavyComponent = dynamic(
  () => import('./HeavyComponent'),
  { loading: () => <Skeleton /> }
);

export default () => <HeavyComponent />;
```

2. **Tree Shaking**
```typescript
// ❌ Bad: Imports entire lodash
import _ from 'lodash';
const result = _.debounce(fn, 300);

// ✅ Good: Only imports debounce
import { debounce } from 'lodash-es';
const result = debounce(fn, 300);
```

3. **Dependency Evaluation**
```json
{
  "dependencies": {
    "framer-motion": "10.16.0",
    "react-hook-form": "7.45.0"
  },
  "reasons": {
    "framer-motion": "Animations (optimized, tree-shakes well)",
    "react-hook-form": "Form handling (only 9KB, minimal deps)"
  }
}
```

---

### Performance Metrics Testing
**Pattern**: Continuous performance monitoring

**Key Skills**:
- Web Vitals (CWV) tracking
- Real User Monitoring (RUM)
- Synthetic testing
- Performance regression detection
- Analytics integration

**Web Vitals Implementation**:
```typescript
import { getCLS, getINP, getFCP, getLCP, getTTFB } from 'web-vitals';

export function reportWebVitals() {
  getCLS(console.log);
  getINP(console.log); // replaces getFID (removed in web-vitals v3+)
  getFCP(console.log);
  getLCP(console.log);
  getTTFB(console.log);
}

// src/app/layout.tsx (App Router — ADR-001)
// Call reportWebVitals() in a Client Component or instrumentation.ts
import { reportWebVitals } from '@/lib/metrics';
```

**Targets**:
- FCP: < 1.8s
- LCP: < 2.5s
- CLS: < 0.1
- INP: < 200ms  ← replaces FID (deprecated in web-vitals v3+)
- TTFB: < 600ms

---

### Form & Interaction Testing
**Pattern**: Comprehensive user interaction testing

**Key Skills**:
- Unit testing (Jest)
- Component testing (React Testing Library)
- E2E testing (Cypress)
- User interaction simulation
- Error state verification

**Form Test Example**:
```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
  test('should display validation errors', async () => {
    render(<ContactForm />);
    const button = screen.getByRole('button', { name: /submit/i });
    
    await userEvent.click(button);
    
    expect(screen.getByText('Email required')).toBeInTheDocument();
  });

  test('should submit form with valid data', async () => {
    const onSubmit = jest.fn();
    render(<ContactForm onSubmit={onSubmit} />);
    
    await userEvent.type(
      screen.getByPlaceholderText('Email'),
      'test@example.com'
    );
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    expect(onSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
    });
  });

  test('should disable button while submitting', async () => {
    render(<ContactForm />);
    const button = screen.getByRole('button', { name: /submit/i });
    
    expect(button).not.toBeDisabled();
    // Simulate submission state
    // Verify button is disabled
  });
});
```

---

### Responsive Design Testing
**Pattern**: Verification across breakpoints & devices

**Key Skills**:
- Breakpoint testing (mobile, tablet, desktop)
- Real device testing
- Browser compatibility
- Touch interaction testing
- Viewport size verification

**Responsive Test Checklist**:
```
Mobile (320px - 640px)
  ☐ Layout single column
  ☐ Touch targets 44×44px minimum
  ☐ Text readable without horizontal scroll
  ☐ Images properly sized

Tablet (641px - 1024px)
  ☐ Layout 2 columns where appropriate
  ☐ Navigation menu visible
  ☐ Images optimized for medium screens
  ☐ Spacing adequate

Desktop (1025px+)
  ☐ Layout 3+ columns
  ☐ Navigation horizontal
  ☐ Full-resolution images
  ☐ Proper whitespace usage
```

---

### SEO Optimization
**Pattern**: Search engine visibility

**Key Skills**:
- Meta tags implementation
- Open Graph tags
- Structured data (Schema.org)
- Sitemap & robots.txt
- URL structure
- Mobile-first indexing

**SEO Checklist**:
```typescript
// Meta tags (in Next.js Head or Head component)
<Head>
  <title>Koen Vorsters | Full-Stack Developer</title>
  <meta name="description" content="Professional portfolio showcasing..." />
  <meta property="og:title" content="Koen Vorsters | Developer" />
  <meta property="og:description" content="..." />
  <meta property="og:image" content="/og-image.jpg" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</Head>

// Structured data
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Koen Vorsters",
  "url": "https://koenvorstersportfolio.com",
  "jobTitle": "Full-Stack Developer",
  "workLocation": "Remote"
}
</script>
```

---

## 🚀 QA Workflow

1. **Automated Testing** → Jest, React Testing Library
2. **Component Testing** → Visual regression, accessibility
3. **E2E Testing** → User flows, critical paths
4. **Performance Audit** → Lighthouse, Web Vitals
5. **Accessibility Audit** → WCAG compliance, screen readers
6. **Responsive Testing** → All breakpoints, devices
7. **Monitoring** → Production metrics, analytics

---

## ✅ Quality Checklist

- [ ] All tests passing (unit & E2E)
- [ ] Lighthouse >95 all categories
- [ ] WCAG 2.1 AA 100% compliant
- [ ] Zero accessibility violations (axe)
- [ ] Responsive across mobile/tablet/desktop
- [ ] Bundle size < 200KB (gzip)
- [ ] Load time < 3s
- [ ] SEO meta tags present
- [ ] No console errors/warnings

---

## 📊 Metrics Dashboard

```
Performance (Lighthouse)
├─ Performance: 96/100 ✅
├─ Accessibility: 98/100 ✅
├─ Best Practices: 96/100 ✅
└─ SEO: 100/100 ✅

Web Vitals
├─ LCP: 1.8s ✅
├─ FID: 45ms ✅
├─ CLS: 0.05 ✅
├─ FCP: 0.9s ✅
└─ TTFB: 400ms ✅

Accessibility
├─ WCAG AA: 100% ✅
├─ Color Contrast: All Pass ✅
├─ Keyboard Nav: Tested ✅
└─ Screen Readers: Tested ✅
```

---

**Quality Excellence = Reliable & Trustworthy 🎯**
