"use client"
import Image from "next/image";
import Link from "next/link";
import { NavDrawer } from "@/components/ui/NavDrawer";
import { useEffect, useState } from "react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        // Check scroll position immediately on mount
        setIsScrolled(window.scrollY > 20);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${
            isScrolled
                ? "bg-[#070e1a]/80 backdrop-blur-md shadow-lg shadow-black/20"
                : "bg-transparent"
        }`}>
            <div className="max-w-9/10 mx-auto px-6 py-4 flex flex-row justify-between items-center">
                <div className={"flex flex-row items-center gap-2"}>
                    <Image src="/logo.svg" alt="Vercel Logo" width={45} height={30} />
                    <Link href="/" className={"text-accent font-bold text-[1.3rem]"}>Waverest</Link>
                </div>
                <NavDrawer/>
            </div>
        </header>
    );
}