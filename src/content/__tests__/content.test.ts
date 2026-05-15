import { projects, type Project } from '../projects';
import { skills, type Skill } from '../skills';

describe('content/projects', () => {
  it('exports a non-empty projects array', () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
  });

  it('every project has required fields', () => {
    projects.forEach((project: Project) => {
      expect(project).toHaveProperty('id');
      expect(project).toHaveProperty('title');
      expect(project).toHaveProperty('description');
      expect(project).toHaveProperty('tags');
      expect(project).toHaveProperty('featured');

      expect(typeof project.id).toBe('string');
      expect(project.id.length).toBeGreaterThan(0);
      expect(typeof project.title).toBe('string');
      expect(project.title.length).toBeGreaterThan(0);
      expect(Array.isArray(project.tags)).toBe(true);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(typeof project.featured).toBe('boolean');
    });
  });

  it('has no duplicate project IDs', () => {
    const ids = projects.map((p) => p.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  it('optional links are valid URLs when present', () => {
    const urlPattern = /^https?:\/\//;
    projects.forEach((project) => {
      if (project.github) {
        expect(project.github).toMatch(urlPattern);
      }
      if (project.link) {
        expect(project.link).toMatch(urlPattern);
      }
    });
  });

  it('at least one project is featured', () => {
    expect(projects.some((p) => p.featured)).toBe(true);
  });
});

describe('content/skills', () => {
  const validCategories: Skill['category'][] = ['frontend', 'backend', 'ai-iot', 'tools'];

  it('exports a non-empty skills array', () => {
    expect(Array.isArray(skills)).toBe(true);
    expect(skills.length).toBeGreaterThan(0);
  });

  it('every skill has required fields', () => {
    skills.forEach((skill: Skill) => {
      expect(typeof skill.name).toBe('string');
      expect(skill.name.length).toBeGreaterThan(0);
      expect(skill.icon).toBeDefined();
      expect(validCategories).toContain(skill.category);
    });
  });

  it('all four skill categories are represented', () => {
    const categories = new Set(skills.map((s) => s.category));
    validCategories.forEach((cat) => {
      expect(categories).toContain(cat);
    });
  });

  it('has no duplicate skill names', () => {
    const names = skills.map((s) => s.name);
    const unique = new Set(names);
    expect(unique.size).toBe(names.length);
  });
});
