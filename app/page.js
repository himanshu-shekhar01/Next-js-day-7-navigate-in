"use client"

import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Home() {
  const pathname = usePathname()
  return (
    <div>
      <h1>Home</h1>
      <h2>This is our page</h2>
    </div>
  );
}
