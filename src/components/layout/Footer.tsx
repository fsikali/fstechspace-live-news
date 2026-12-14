import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link href="/" className="footer-brand">
        FSTechSpace TV
      </Link>

      <p>
        © 2026 FSTechSpace TV. Business, startups & technology reporting.
      </p>
    </footer>
  );
}