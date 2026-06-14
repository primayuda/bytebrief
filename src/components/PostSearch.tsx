// src/components/PostSearch.tsx
import { useMemo, useState, type ChangeEvent } from 'react';

type Post = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};

interface Props {
  posts: Post[];
}

export default function PostSearch({ posts }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return posts;

    return posts.filter((post) => {
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, posts]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <div className="post-search">
      <input
        type="search"
        placeholder="Search posts..."
        value={query}
        onChange={handleChange}
        className="search-input"
      />
      <p className="result-count">
        {filtered.length} of {posts.length} posts
      </p>
      <ul>
        {filtered.map((post) => (
          <li key={post.id}>
            <a href={`/blog/${post.id}`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
