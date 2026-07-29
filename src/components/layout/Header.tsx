"use client"
import Image from "next/image";
import Link from "next/link";
import { NavDrawer } from "@/components/ui/NavDrawer";

export default function Header() {
    return (
        <header className={"flex flex-row justify-between items-center mt-4 relative z-10"}>
            <div className={"flex flex-row items-center gap-2"}>
                <Image src="/logo.svg" alt="Vercel Logo" width={45} height={30} />
                <Link href="/" className={"text-accent font-bold text-[1.3rem]"}>Waverest</Link>     {/* from-cyan-600 to-cyan-900 bg-clip-text bg-linear-to-r text-lg text-transparent font-bold */}
            </div>
            <NavDrawer/>
        </header>
    );
}