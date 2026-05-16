import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface MdxPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  tags: string[];
  featured: boolean;
  content: string;
}

const postsDirectory = path.join(process.cwd(), 'src/content/posts');

export function getAllMdxPosts(): MdxPost[] {
  const files = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.mdx'));
  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, '');
    const fullPath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    return {
      slug,
      title: data.title as string,
      excerpt: data.excerpt as string,
      date: String(data.date),
      readingTime: data.readingTime as number,
      tags: (data.tags as string[]) || [],
      featured: (data.featured as boolean) || false,
      content,
    };
  });
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getMdxPost(slug: string): MdxPost | undefined {
  return getAllMdxPosts().find((p) => p.slug === slug);
}

export function getFeaturedPosts(): MdxPost[] {
  return getAllMdxPosts().filter((post) => post.featured);
}
