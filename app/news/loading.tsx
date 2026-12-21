
import NewsSkeleton from "../components/NewsSkeleton";

export default function Loading() {
  return (
    <div className="inner-page">
      <div className="section-heading">
        <span className="eyebrow">THE NEWSROOM</span>

        <h1>Latest news</h1>

        <p>Loading the latest stories..</p>
      </div>

      <NewsSkeleton />
    </div>
  );
}
