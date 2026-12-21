
import Link from "next/link";

import { getNews } from "@/lib/news";
import SectionHeading from "../components/SectionHeading";

const categoryStyles = [
  {
    name: "Technology",
    icon: "",
    color: "blue",
    description: "Innovation, science and the digital world.",
  },
  {
    name: "Business",
    icon: "",
    color: "orange",
    description: "Markets, companies and the global economy.",
  },
  {
    name: "Sports",
    icon: "",
    color: "green",
    description: "Teams, athletes and defining moments.",
  },
  {
    name: "Health",
    icon: "",
    color: "pink",
    description: "Wellbeing, research and medical discoveries.",
  },
  {
    name: "Politics",
    icon: "",
    color: "purple",
    description: "Policy, leadership and public affairs.",
  },
  {
    name: "Lifestyle",
    icon: "",
    color: "yellow",
    description: "Culture, travel and everyday life.",
  },
];

export default async function CategoriesPage() {
  const { posts } = await getNews(30, 0);

  const tags = new Set(
    posts.flatMap((post) =>
      post.tags.map((tag) => tag.toLowerCase())
    )
  );

  return (
    <div className="inner-page">
      <SectionHeading
        eyebrow="EXPLORE THE WORLD"
        title="Find your perspective."
        description="Explore the topics you care about, all in one place."
      />

      <div className="category-grid">
        {categoryStyles.map((category) => {
          const count = posts.filter((post) =>
            post.tags.some((tag) =>
              tag
                .toLowerCase()
                .includes(category.name.toLowerCase())
            )
          ).length;

          return (
            <Link
              href={`/news?category=${category.name.toLowerCase()}`}
              className={`category-card ${category.color}`}
              key={category.name}
            >
              <div className="category-icon">
                {category.icon}
              </div>

              <div>
                <h2>{category.name}</h2>

                <p>{category.description}</p>

                <span>
                  {count || (tags.size ? 0 : 0)} stories
                  <b>↗</b>
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
