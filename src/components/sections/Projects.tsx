import { projects, Project } from '@/content/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ProjectsClient } from '@/components/sections/ProjectsClient';
import { getPinnedRepos, GitHubRepo } from '@/lib/github';

export const Projects = async () => {
  const featuredProjects = projects.filter((p: Project) => p.featured);
  const liveRepos = await getPinnedRepos();

  const repoMap = new Map<string, GitHubRepo>(
    liveRepos.map((r) => [r.name.toLowerCase(), r])
  );

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <ProjectsClient />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project: Project, index: number) => {
            const liveRepo = project.githubRepo
              ? repoMap.get(project.githubRepo.toLowerCase())
              : undefined;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                stars={liveRepo?.stargazers_count}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
