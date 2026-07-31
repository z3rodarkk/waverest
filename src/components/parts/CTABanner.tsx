"use client"
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@gravity-ui/icons";

export default function CTABanner() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-800" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative px-10 py-16 sm:px-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to build something great?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Tell us about your project. We'll get back to you within 24 hours with
              a plan and an honest quote.
            </p>
            <Button
              variant="ghost"
              size="lg"
              className="bg-white/15 border-white/30 hover:bg-white/25"
            >
              Get in touch <ArrowRight width={16} height={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
