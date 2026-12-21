
import { Suspense } from "react";

import { getNews } from "@/lib/news";

import NewsSearch from "../components/NewsSearch";
import NewsSkeleton from "../components/NewsSkeleton";
import SectionHeading from "../components/SectionHeading";

async function NewsCatalog() {
  const { posts } = await getNews(30, 0);

  return <NewsSearch posts={posts} />;
}

export default async function NewsPage() {
  "use cache";

  return (
    <div className="inner-page">
      <SectionHeading
        eyebrow="THE NEWSROOM"
        title="Latest news"
        description="A fresh perspective on the stories shaping our world."
      />

      <Suspense fallback={<NewsSkeleton />}>
        <NewsCatalog />
      </Suspense>
    </div>
  );
}
