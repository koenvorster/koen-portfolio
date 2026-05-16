import { FileText, FolderKanban, NotebookText, Sparkles } from 'lucide-react';
import { projects } from '@/content/projects';
import { getAllMdxPosts } from '@/content/blog';
import { getAllHowTos } from '@/content/howtos';

export default function AdminDashboardContentPage() {
  const posts = getAllMdxPosts();
  const howtos = getAllHowTos();
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <header className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
        <div className="mb-sm flex items-center gap-sm text-accent-light dark:text-accent-dark">
          <FileText className="h-5 w-5" />
          <span className="text-small font-semibold uppercase tracking-[0.2em]">
            Contentbeheer
          </span>
        </div>
        <h1 className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark">
          Content overzicht
        </h1>
        <p className="mt-xs max-w-2xl text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
          Inhoudelijke status van projecten, blogposts en AI how-to&apos;s die in de portfolio gebruikt worden.
        </p>
      </header>

      <section className="grid gap-md md:grid-cols-4">
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-md shadow-sm">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Totale projecten</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{projects.length}</p>
        </article>
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-md shadow-sm">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Featured projecten</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{featuredProjects.length}</p>
        </article>
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-md shadow-sm">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Blogposts</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{posts.length}</p>
        </article>
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-md shadow-sm">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">AI How-to&apos;s</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{howtos.length}</p>
        </article>
      </section>

      <section className="grid gap-md xl:grid-cols-2">
        <article className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
          <div className="mb-md flex items-center gap-sm">
            <FolderKanban className="h-5 w-5 text-accent-light dark:text-accent-dark" />
            <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">Projecten</h2>
          </div>
          <div className="space-y-sm">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div>
                    <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">{project.title}</p>
                    <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{project.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border-light dark:border-border-dark px-sm py-0.5 text-small font-medium text-text-secondary-light dark:text-text-secondary-dark">
                    {project.featured ? 'Featured' : 'Standard'}
                  </span>
                </div>
                <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">
                  {project.tags.join(' • ')}
                </p>
              </div>
            ))}
          </div>
        </article>

        <div className="flex flex-col gap-md">
          <article className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
            <div className="mb-md flex items-center gap-sm">
              <NotebookText className="h-5 w-5 text-accent-light dark:text-accent-dark" />
              <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">Blogcontent</h2>
            </div>
            <div className="space-y-sm">
              {posts.map((post) => (
                <div
                  key={post.slug}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md"
                >
                  <div className="flex items-start justify-between gap-sm">
                    <div>
                      <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">{post.title}</p>
                      <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{post.excerpt}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-border-light dark:border-border-dark px-sm py-0.5 text-small font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      {post.featured ? 'Featured' : 'Published'}
                    </span>
                  </div>
                  <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">
                    {post.date} • {post.readingTime} min
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
            <div className="mb-md flex items-center gap-sm">
              <Sparkles className="h-5 w-5 text-accent-light dark:text-accent-dark" />
              <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">AI How-to&apos;s</h2>
            </div>
            <div className="space-y-sm">
              {howtos.map((howto) => (
                <div
                  key={howto.slug}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md"
                >
                  <div className="flex items-start justify-between gap-sm">
                    <div>
                      <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">
                        {howto.icon} {howto.title}
                      </p>
                      <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{howto.excerpt}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-border-light dark:border-border-dark px-sm py-0.5 text-small font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      {howto.difficulty}
                    </span>
                  </div>
                  <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">
                    {howto.category} • {howto.readingTime} min
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}