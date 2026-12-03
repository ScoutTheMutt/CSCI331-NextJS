import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>NextJS Homework</h1>
      <ul>
        <li><Link href="/count">Counters</Link></li>
        <li><Link href="/githublink">GitHub repo and final project idea</Link></li>
        <li><Link href="/store">Store</Link></li>
      </ul>
    </>
  );
}