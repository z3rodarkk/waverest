import { Badge } from "@/components/ui/Badge";

export default function ContactHero() {
  return (
    <section className="relative py-20 max-lg:py-15 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-gradient-radial from-cyan-600/15 to-transparent rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-9/10 mx-auto px-6 text-center">
        <Badge className="mb-6">Contact</Badge>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5">
          Let's{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            work together
          </span>
        </h1>
        <p className="text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
          Drop us some words — we are responding within 24 hours and are always glad to chat
          about your project before any actions.
        </p>
      </div>
    </section>
  );
}
