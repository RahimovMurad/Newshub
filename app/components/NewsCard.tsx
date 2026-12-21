
import Link from "next/link";

import type { NewsPost } from "@/types/news";
import { getCategoryName } from "@/lib/news";

export default function NewsCard({
  post,
  featured = false,
}: {
  post: NewsPost;
  featured?: boolean;
}) {
  const tag = post.tags?.[0] ?? "News";

  return (
    <article
      className={`news-card ${featured ? "featured-card" : ""}`}
    >
      <div className="card-art">
        <span className="art-orbit" />

        <span className="art-symbol">
          {tag.toLowerCase().includes("tech")
            ? ""
            : tag.toLowerCase().includes("sport")
              ? ""
              : ""}
        </span>

        <span className="art-label">
          {getCategoryName(tag)}
        </span>
      </div>

      <div className="card-content">
        <div className="card-meta">
          <span>{getCategoryName(tag)}</span>

          <span>{post.views.toLocaleString()} views</span>
        </div>

        <h3>
          <Link href={`/news/${post.id}`}>
            {post.title}
          </Link>
        </h3>

        <p>{post.body}</p>

        <div className="card-bottom">
          <span>By NewsHub Desk</span>

          <Link
            href={`/news/${post.id}`}
            className="read-link"
          >
            Read story
          </Link>
        </div>
      </div>
    </article>
  );
}
