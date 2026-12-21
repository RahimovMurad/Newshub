
import { cacheLife } from "next/cache";
import SectionHeading from "../components/SectionHeading";

export default async function AboutPage() {
  "use cache";

  cacheLife("days");

  return (
    <div className="inner-page about-page">
      <SectionHeading
        eyebrow="WHO WE ARE"
        title="A clearer view of the world."
        description="NewsHub is a modern editorial experience built for curious minds and thoughtful readers."
      />

      <div className="about-feature">
        <div className="about-mark">
          NH<span></span>
        </div>

        <div>
          <span className="eyebrow">OUR MISSION</span>

          <h2>Make information more meaningful.</h2>

          <p>
            We believe good journalism starts with curiosity and earns
            trust through clarity. NewsHub brings stories and perspectives
            together in a calm, accessible space so readers can stay
            informed and make sense of a changing world.
          </p>
        </div>
      </div>

      <div className="values-grid">
        <div>
          <span>01 / CLARITY</span>
          <h3>Context matters.</h3>
          <p>
            We make complex topics easier to follow and understand.
          </p>
        </div>

        <div>
          <span>02 / CURIOSITY</span>
          <h3>Keep exploring.</h3>
          <p>
            We make room for fresh ideas and perspectives.
          </p>
        </div>

        <div>
          <span>03 / CONNECTION</span>
          <h3>Stories bring us closer.</h3>
          <p>
            We cover the conversations shaping communities.
          </p>
        </div>
      </div>
    </div>
  );
}
