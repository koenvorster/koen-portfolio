/**
 * Shared domain types for all content in src/content/.
 * Components must import from here — never duplicate type definitions.
 */

export type { BlogPost, BlogSection } from '@/content/blog';
export type { Project } from '@/content/projects';
export type { TimelineEntry, StatItem } from '@/content/experience';

/** Generic tag string — used across blog, projects */
export type Tag = string;

/** ISO-8601 date string e.g. "2026-05-10" */
export type ISODate = string;
