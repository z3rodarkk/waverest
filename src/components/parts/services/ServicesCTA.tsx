"use client";

import { Button } from "@heroui/react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServicesCTA() {
  const router = useRouter();

  return (
    <section className="py-24 bg-[#060c16]">
      <div className="max-w-9/10 mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Let's talk about your project
        </h2>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          We take on a limited number of projects each 3 months to ensure every client
          gets our full attention and quality prod. Drop us a message and we'll see if everything plays.
        </p>
        <Button
          size="lg"
          onClick={() => router.push("/contact")}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 font-semibold"
        >
          Start a conversation <ArrowRight size={16} />
        </Button>
      </div>
    </section>
  );
}
