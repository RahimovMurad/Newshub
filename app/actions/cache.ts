
"use server";

import {
  revalidatePath,
  revalidateTag,
  updateTag,
} from "next/cache";

export async function invalidateAllNews() {
  revalidateTag("news", "max");

  revalidatePath("/news");
  revalidatePath("/");
}

export async function invalidateSelectedNews(formData: FormData) {
  const id = Number(formData.get("newsId"));

  if (!Number.isInteger(id) || id < 1) {
    return;
  }

  revalidateTag(`news-${id}`, "max");
  revalidatePath(`/news/${id}`);
}

export async function revalidateFeaturedNews() {
  updateTag("featured-news");

  revalidatePath("/");
}

export async function refreshDashboard() {
  revalidatePath("/cache-dashboard");
}
