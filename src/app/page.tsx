import Image from "next/image";
import { Button } from '@heroui/react';
import Link from "next/link";

export default function Home() {
  return (
      <>
          <Image src="/logo.svg" alt="Vercel Logo" width={72} height={16} />
          <Link href="/" className={"text-accent"}>Waverest</Link>     {/* from-cyan-600 to-cyan-900 bg-clip-text bg-linear-to-r text-lg text-transparent font-bold */}
      </>
  );
}
