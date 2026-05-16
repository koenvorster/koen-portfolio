import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface HowTo {
  slug: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number;
  tags: string[];
  icon: string;
  color: string;
  date: string;
  content: string;
}

export type HowToMeta = Omit<HowTo, 'content'>;

const howtoDirectory = path.join(process.cwd(), 'src/content/howtos');

export function getAllHowTos(): HowTo[] {
  const files = fs.readdirSync(howtoDirectory).filter((f) => f.endsWith('.mdx'));
  const howtos = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, '');
    const fullPath = path.join(howtoDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    return {
      slug,
      title: data.title as string,
      titleEn: data.titleEn as string,
      excerpt: data.excerpt as string,
      excerptEn: data.excerptEn as string,
      category: data.category as string,
      difficulty: data.difficulty as HowTo['difficulty'],
      readingTime: data.readingTime as number,
      tags: (data.tags as string[]) || [],
      icon: data.icon as string,
      color: data.color as string,
      date: String(data.date),
      content,
    };
  });
  return howtos.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getHowTo(slug: string): HowTo | undefined {
  return getAllHowTos().find((h) => h.slug === slug);
}

export function getHowTosByCategory(category: string): HowTo[] {
  return getAllHowTos().filter((h) => h.category === category);
}
