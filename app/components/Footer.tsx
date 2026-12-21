import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link href="/" className="brand">
          <span className="brand-icon"></span>
          NewsHub
        </Link>

        <p>Clear perspectives. Better informed.</p>
      </div>

      <div className="footer-links">
        <Link href="/news">Latest News</Link>
        <Link href="/categories">Categories</Link>
        <Link href="/about">Our Mission</Link>
      </div>

      <span>
        2026 NewsHub. All rights reserved.
      </span>
    </footer>
  );
}