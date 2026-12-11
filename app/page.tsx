import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <Link href="/about">About</Link><br />
      <Link href="/api/users">users.json</Link><br />
      <Link href="/api/twoparallel">TwoParallel.json</Link><br /><br />

      <Link href="/api/test">todo.json</Link><br />

      <Link href="/frontend/fetch">fetch.tsx</Link><br />

    </div>
  );
}
