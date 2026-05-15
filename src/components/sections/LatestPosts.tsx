import { LatestPostsClient } from '@/components/sections/LatestPostsClient';

export const LatestPosts = () => {
  return (
    <section id="blog" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <LatestPostsClient />
      </div>
    </section>
  );
};
