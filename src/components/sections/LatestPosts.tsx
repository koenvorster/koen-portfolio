import { getAllMdxPosts } from '@/content/blog';
import { LatestPostsClient } from '@/components/sections/LatestPostsClient';

export const LatestPosts = () => {
  const posts = getAllMdxPosts();
  return (
    <section id="blog" className="py-3xl px-sm sm:px-md lg:px-lg bg-bg-secondary-light dark:bg-bg-secondary-dark">
        <div className="max-w-6xl mx-auto">
        <LatestPostsClient posts={posts} />
      </div>
    </section>
  );
};
