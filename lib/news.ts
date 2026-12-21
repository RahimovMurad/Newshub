import { cacheLife, cacheTag } from "next/cache";

import type { NewsPost, NewsResponse } from "@/types/news";

const API_URL =
  process.env.NEWS_API_URL ?? "https://dummyjson.com/posts";

export async function getNews(
  limit = 30,
  skip = 0
): Promise<NewsResponse> {
  "use cache";

  cacheLife("catalog");
  cacheTag("news");

  const response = await fetch(`${API_URL}?limit=${limit}&skip=${skip}`);

  if (!response.ok) {
    throw new Error("Unable to load news articles.");
  }

  const data = (await response.json()) as NewsResponse;

  return {
    ...data,
    cachedAt: new Date().toISOString(),
  };
}

export async function getNewsById(id: number): Promise<NewsPost> {
  "use cache";

  cacheLife("catalog");
  cacheTag("news", `news-${id}`);

  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Unable to load this article.");
  }

  return response.json();
}

export async function getFeaturedNews(): Promise<NewsPost[]> {
  "use cache";

  cacheLife("featured");
  cacheTag("news", "featured-news");

  const data = await getNews(8, 0);

  return data.posts.slice(0, 4);
}

export async function getLiveNews(): Promise<NewsResponse> {
  
  const response = await fetch(`${API_URL}?limit=12&skip=0`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Live feed is temporarily unavailable.");
  }

  return response.json();
}

export function getCategoryName(tag: string): string {
  return tag
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}