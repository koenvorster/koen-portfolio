# ⚡ Gemini Fast Skills - Frontend Code Generation

**Agent Role**: Ultra-fast React component scaffolding & code generation  
**Model**: Gemini Flash (default) or Flash-lite (urgent)  
**Speed Target**: <2 minutes per component

---

## 🎯 Core Competencies

### Component Scaffolding
**Speed**: 30-60 seconds per component

**What You Get**:
- TypeScript interfaces for props
- Complete component structure
- Tailwind CSS classes
- React hooks setup
- Error boundaries

**Example Prompt**:
```
Gemini (Flash):
"Generate a ProjectCard component in TypeScript.
Props: title, description, image, technologies (array), links (live, github)
Styling: Tailwind CSS, responsive, shadows
Include: Image lazy loading, tech tags, CTA buttons
Make it reusable and production-ready."
```

**Output** (< 1 minute):
```typescript
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  links: {
    live?: string;
    github?: string;
  };
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  technologies,
  links,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Component implementation */}
    </div>
  );
};
```

---

### TypeScript Interface Generation
**Speed**: <30 seconds

**What You Get**:
- Typed props interfaces
- Optional/required fields
- Union types for variants
- Proper JSDoc comments

**Example**:
```typescript
// Gemini generates this instantly
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}
```

---

### Tailwind CSS Utility Generation
**Speed**: <30 seconds

**What You Get**:
- Complete Tailwind classes
- Responsive breakpoints
- Dark mode variants
- Hover/focus states

**Example Prompt**:
```
Gemini:
"Generate Tailwind classes for a card component:
- White background with shadow
- Rounded corners
- Padding for spacing
- Hover effect (shadow lift)
- Dark mode support
- Responsive padding mobile/desktop
Output: Just the className strings"
```

**Output**:
```
light: "bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow dark:bg-gray-900 dark:text-white"
mobile: "p-4"
desktop: "p-6"
```

---

### Hook & Composition Patterns
**Speed**: 1-2 minutes

**What You Get**:
- Custom hooks
- Component composition
- State management
- Effect patterns

**Example**:
```
Gemini:
"Generate a useFormValidation hook that:
- Tracks form state
- Validates on blur
- Shows error messages
- Handles submit

Return: errors object, touched object, setValue function"
```

---

## 📋 Common Patterns (Copy-Paste Ready)

### Pattern 1: Button Component
```
Gemini Prompt:
"Generate a Button component with:
- 3 variants: primary, secondary, ghost
- 3 sizes: sm, md, lg
- Loading state with spinner
- Disabled state
- Icon support (left/right)
Output: TypeScript, Tailwind, copy-paste ready"

Expected: 45 seconds, production-ready code
```

### Pattern 2: Form Input
```
Gemini Prompt:
"Generate a FormInput component for React Hook Form:
- Text input with error display
- Label and helper text
- Accessibility (ARIA labels, focus ring)
- TypeScript props interface
- Tailwind styling
Output: Copy-paste ready, 100% TypeScript"

Expected: 60 seconds
```

### Pattern 3: Grid Layout
```
Gemini Prompt:
"Generate responsive grid component:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Gap: 16px
- TypeScript props for gap, columns, children
Output: Production-ready Tailwind"

Expected: 30 seconds
```

---

## 🚀 Workflow: From Design to Code (3 minutes)

```
1. You: "Gemini, scaffold ProjectCard component"
   └─ Gemini: Generates TypeScript + Tailwind (45s)

2. You: "Add Framer Motion animations"
   └─ Gemini: Adds animation variants (30s)

3. You: "Generate unit tests"
   └─ Gemini-Testing: Creates test suite (60s)

Total: 3 minutes from concept to tested component ⚡
```

---

## 💡 Pro Tips for Fast Generation

### Tip 1: Be Specific
```
❌ "Generate a component"
✅ "Generate ProjectCard component with title, description, image, tech tags, CTA buttons"
```

### Tip 2: Reference Standards
```
"Generate component following:
- TypeScript strict mode
- Tailwind CSS only
- React Hook patterns
- WCAG accessibility"
```

### Tip 3: Output Format Matters
```
"Output:
- Just the component code
- Include TypeScript interfaces
- Include Tailwind utilities
- Copy-paste ready, no explanations"
```

### Tip 4: Batch Generation
```
"Generate 5 components:
1. Button (3 variants, 3 sizes)
2. Input (with validation)
3. Card (with image support)
4. Grid (responsive)
5. Modal (with close button)

Output: Each as separate TypeScript files"
```

---

## 📊 Generation Speed Benchmarks

| Task | Time | Quality |
|------|------|---------|
| Button component | 30s | ✅ Production |
| Form input | 45s | ✅ Production |
| Grid layout | 30s | ✅ Production |
| 5 components batch | 2 min | ✅ Production |
| Component with tests | 3 min | ✅ Production |
| Full page component | 5 min | ✅ Production |

---

## 🎯 When to Use Gemini-Fast

✅ **Perfect For**:
- Rapid component scaffolding
- Boilerplate generation
- Multi-file generation
- Quick type definitions
- Styling utilities

❌ **NOT For**:
- Complex business logic
- Architecture decisions
- Performance optimization
- Bug analysis
- Code reviews

**Rule**: Use Gemini-Fast for generation, Claude for review & decisions

---

## 📝 Quality Checklist

Generated code must pass:
- [ ] TypeScript strict mode
- [ ] No `any` types
- [ ] Tailwind CSS only
- [ ] Responsive mobile-first
- [ ] WCAG accessible
- [ ] React best practices
- [ ] ESLint passing

---

**Ultra-Fast Frontend Generation = More Time for Excellence ⚡**
