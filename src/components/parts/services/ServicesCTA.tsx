"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServicesCTA() {
  const router = useRouter();

  return (
    <section className="py-24 bg-[#060c16]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Let's talk about your project
        </h2>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          We take on a limited number of projects each quarter to ensure every client
          gets our full attention. Drop us a message and let's see if we're a fit.
        </p>
        <Button variant="primary" size="lg" onClick={() => router.push("/contact")}>
          Start a conversation <ArrowRight size={16} />
        </Button>
      </div>
    </section>
  );
}
