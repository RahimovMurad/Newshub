
import Link from "next/link";
import { notFound } from "next/navigation";

import { getNewsById, getCategoryName } from "@/lib/news";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  "use cache";

  const { id } = await params;
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId < 1) {
    notFound();
  }

  let post;

  try {
    post = await getNewsById(postId);
  } catch {
    notFound();
  }

  const tag = post.tags?.[0] ?? "News";

  return (
    <article className="article-page">
      <Link href="/news" className="back-link">
        Back to all stories
      </Link>

      <div className="article-header">
        <span className="category-chip">
          {getCategoryName(tag)}
        </span>

        <h1>{post.title}</h1>

        <p className="article-deck">
          A closer look at the ideas, developments and conversations
          behind today's headlines.
        </p>

        <div className="article-byline">
          <span className="avatar">NH</span>

          <div>
            <b>NewsHub Editorial</b>
            <span>News desk Article{post.id}</span>
          </div>

          <span className="article-views">
            {post.views.toLocaleString()} views
          </span>
        </div>
      </div>

      <div className="article-art">
        <div className="article-art-inner">
          <span>NEWSHUB / SPECIAL REPORT</span>
          <b>{getCategoryName(tag)}</b>
          <i></i>
        </div>
      </div>

      <div className="article-body">
        <p className="lead">{post.body}</p>

        <p>
          {post.body} This story is part of our ongoing coverage.
          NewsHub brings together context and perspectives to help
          readers understand the topics that matter.
        </p>

        <blockquote>
          “The most important stories are the ones that help us
          see the world a little more clearly.”
        </blockquote>

        <p>
          As the conversation develops, we will continue to follow
          the key updates and provide a clear summary of what comes
          next.
        </p>

        <div className="article-tags">
          {post.tags.map((item) => (
            <span key={item}>#{item}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
