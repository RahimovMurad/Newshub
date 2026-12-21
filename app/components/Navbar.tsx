
import Link from "next/link";
import { ThemeToggle } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/categories", label: "Categories" },
  { href: "/live", label: "Live Feed" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-icon">▣</span>
          NewsHub
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link
            className="dashboard-link"
            href="/cache-dashboard"
          >
            Cache Dashboard
          </Link>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
