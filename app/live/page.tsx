
import { connection } from "next/server";

import { getLiveNews } from "@/lib/news";
import SectionHeading from "../components/SectionHeading";
import LiveTimestamp from "../components/LiveTimestamp";

export default async function LivePage() {
  await connection();

  const { posts } = await getLiveNews();

  return (
    <div className="inner-page">
      <SectionHeading
        eyebrow="UPDATING LIVE"
        title="Live news feed"
        description="A fresh snapshot of the latest stories from the NewsHub wire."
      />

      <div className="live-status">
        <span className="pulse-dot" />
        Live feed <LiveTimestamp />
      </div>

      <div className="timeline">
        {posts.map((post, index) => (
          <article className="timeline-item" key={post.id}>
            <div className="timeline-marker">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="timeline-card">
              <span className="eyebrow">
                {post.tags[0] ?? "LATEST"} NEWS UPDATE
              </span>

              <h2>{post.title}</h2>

              <p>{post.body}</p>

              <span className="timeline-meta">
                NewsHub wire {post.views.toLocaleString()} views
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
