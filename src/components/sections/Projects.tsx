import { getLocalizedProjects, Project } from '@/content/projects';
import { ProjectsClient } from '@/components/sections/ProjectsClient';
import { getPinnedRepos, GitHubRepo } from '@/lib/github';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';

export const Projects = async () => {
  const locale = await getServerLocale();
  const projects = getLocalizedProjects(locale);
  const featuredProjects = projects.filter((p: Project) => p.featured);
  
  const allTags = Array.from(
    new Set(featuredProjects.flatMap((p) => p.tags))
  ).sort();

  const liveRepos = await getPinnedRepos();
  const repoMap = new Map<string, GitHubRepo>(
    liveRepos.map((r) => [r.name.toLowerCase(), r])
  );

  const projectsWithStars = featuredProjects.map(project => ({
    ...project,
    stars: project.githubRepo ? repoMap.get(project.githubRepo.toLowerCase())?.stargazers_count : undefined
  }));

  return (
    <section id="projects" aria-label="Featured projects and portfolio work" className="py-3xl px-sm sm:px-md lg:px-lg bg-bg-tertiary-light dark:bg-bg-tertiary-dark">
      <div className="max-w-6xl mx-auto">
        <ProjectsClient 
          title={getSiteCopy(locale).projects.title}
          description={getSiteCopy(locale).projects.description}
          allProjects={projectsWithStars}
          allTags={allTags}
        />
      </div>
    </section>
  );
};
