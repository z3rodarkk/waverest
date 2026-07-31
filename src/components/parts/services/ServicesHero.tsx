import { Badge } from "@/components/ui/Badge";

export default function ServicesHero() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-radial from-blue-600/20 via-cyan-500/10 to-transparent rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <Badge className="mb-6">Services</Badge>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
          What we{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            specialise in
          </span>
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          A focused set of services built around the tools we know best. No generalist
          agencies. No outsourcing. Just a tight team that ships quality work.
        </p>
      </div>
    </section>
  );
}
