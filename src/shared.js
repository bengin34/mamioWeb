import { useEffect } from 'react';
import { blogPostIds, blogPosts, getBlogPostPath } from './blog-content';

/* Intersection observer for the fade-in on landing pages */
export function useReveal(ref, options) {
  useEffect(() => {
    const targets = ref.current?.querySelectorAll?.('.anim') ?? [];
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, ...(options ?? {}) },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ref, options]);
}

export function getBlogLinks(lang, postIds = blogPostIds) {
  return postIds
    .map((postId) => ({
      id: postId,
      path: getBlogPostPath(postId, lang),
      post: blogPosts[postId]?.locales?.[lang],
    }))
    .filter((item) => item.path && item.post);
}
