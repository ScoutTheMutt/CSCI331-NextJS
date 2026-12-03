import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "NextJS Homework",
  description: "Counter, GitHub link and store components",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/count">Count</Link>
          <Link href="/githublink">GitHub</Link>
          <Link href="/store">Store</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}