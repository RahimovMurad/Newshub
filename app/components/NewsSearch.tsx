
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import type { NewsPost } from "@/types/news";

export default function NewsSearch({
  posts,
}: {
  posts: NewsPost[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () =>
      Array.from(
        new Set(posts.flatMap((post) => post.tags))
      ).sort(),
    [posts]
  );

  const filtered = useMemo(
    () =>
      posts.filter(
        (post) =>
          `${post.title} ${post.body} ${post.tags.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (category === "all" || post.tags.includes(category))
      ),
    [posts, query, category]
  );

  return (
    <div>
      <label className="search-box">
        <span>⌕</span>

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search headlines, topics or keywords..."
        />
      </label>

      <div className="filter-row">
        <div className="category-filters">
          <button
            className={
              category === "all"
                ? "filter-chip active"
                : "filter-chip"
            }
            onClick={() => setCategory("all")}
          >
            All topics
          </button>

          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "filter-chip active"
                  : "filter-chip"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="search-count">
          {filtered.length} stories found
        </div>
      </div>

      <div className="news-grid">
        {filtered.map((post) => (
          <article
            className="news-card compact-card"
            key={post.id}
          >
            <div className="card-content">
              <div className="card-meta">
                <span>{post.tags[0] ?? "News"}</span>
                <span>#{post.id}</span>
              </div>

              <h3>
                <Link href={`/news/${post.id}`}>
                  {post.title}
                </Link>
              </h3>

              <p>{post.body}</p>

              <Link
                href={`/news/${post.id}`}
                className="read-link"
              >
                Read story
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
