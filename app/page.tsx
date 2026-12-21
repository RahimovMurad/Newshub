import Link from "next/link";
import { Suspense } from "react";

import { getFeaturedNews, getNews } from "@/lib/news";

import NewsCard from "./components/NewsCard";
import NewsSkeleton from "./components/NewsSkeleton";

async function FeaturedSection() {
  const posts = await getFeaturedNews();
  const hero = posts[0];

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="live-pill">✦ EDITOR'S PICK</span>

        <h1>
          Stories that shape <em>tomorrow.</em>
        </h1>

        <p>
          Stay curious. Stay informed. Explore the ideas, people and moments
          moving our world forward.
        </p>

        <div className="hero-actions">
          <Link
            href={hero ? `/news/${hero.id}` : "/news"}
            className="button-primary"
          >
            Explore top story <span>↗</span>
          </Link>

          <Link href="/news" className="button-ghost">
            Browse all news
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <b>24/7</b>
            <span>News coverage</span>
          </div>

          <div>
            <b>50+</b>
            <span>Topics explored</span>
          </div>

          <div>
            <b>Global</b>
            <span>Perspectives</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow" />

        <div className="visual-panel">
          <span className="visual-kicker">THE DAILY BRIEFING</span>

          <div className="visual-lines">
            <i />
            <i />
            <i />
          </div>

          <div className="visual-globe">◉</div>

          <div className="visual-bottom">
            <span>NEWS / NOW</span>
            <b>IN FOCUS</b>
          </div>
        </div>

        <div className="floating-note">
          <span></span> Curated for you
        </div>
      </div>
    </section>
  );
}

async function TrendingSection() {
  const { posts } = await getNews(8, 0);

  return (
    <section className="content-section">
      <div className="section-top">
        <div>
          <span className="eyebrow">WHAT'S HAPPENING</span>
          <h2>
            Trending stories <span className="spark"></span>
          </h2>
        </div>

        <Link href="/news" className="text-link">
          View all stories
        </Link>
      </div>

      <div className="news-grid">
        {posts.slice(0, 6).map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="hero-loading">Loading top stories...</div>
        }
      >
        <FeaturedSection />
      </Suspense>

      <Suspense fallback={<NewsSkeleton />}>
        <TrendingSection />
      </Suspense>

      <section className="newsletter">
        <div>
          <span className="eyebrow">THE NEWSHUB BRIEF</span>

          <h2>Good stories, straight to your inbox.</h2>

          <p>
            A considered look at the stories worth your attention.
          </p>
        </div>

        <Link href="/news" className="button-primary">
          Discover the latest
        </Link>
      </section>
    </>
  );
}