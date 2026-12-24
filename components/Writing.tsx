import { getMediumPosts } from '@/lib/medium';
import WritingList, { type WritingEntry } from '@/components/WritingList';

// Server component: the latest Medium posts (newest first, capped in
// lib/medium.ts), read from the Medium RSS feed with a saved fallback.
const Writing = async () => {
  const posts = await getMediumPosts();

  const entries: WritingEntry[] = posts.map((post) => ({
    title: post.title,
    date: post.date,
    tags: post.tags,
    preview: post.preview,
    href: post.link,
  }));

  return <WritingList entries={entries} />;
};

export default Writing;
