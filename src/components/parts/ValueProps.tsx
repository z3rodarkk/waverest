"use client"
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Paintbrush, Server, Thunderbolt } from "@gravity-ui/icons";

export default function ValueProps() {
  const valueProps = [
    {
      icon: Paintbrush,
      title: "Design to deployment",
      desc: "We handle the entire product lifecycle — from prototypes and design systems right to prod.",
    },
    {
      icon: Server,
      title: "Scalable architecture",
      desc: "Every project is built on vision to be elastic to datachanges, user demand and maintainability.",
    },
    {
      icon: Thunderbolt,
      title: "Fast feedback",
      desc: "We always listen to you and providing most new prototypes, ideas, features.",
    },
  ];

  return (
    <section className="py-24 max-lg:py-12">
      <div className="mx-auto px-6">
        <div className="text-center mb-14">
          <Badge className="mb-4">What we do</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            End-to-end product delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valueProps.map(({ icon: Icon, title, desc }) => (
            <Card key={title} hover={false} className="p-8 relative group/card">
              {/* cyan corner brackets */}
              <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500 rounded-tl-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
              <span className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500 rounded-tr-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
              <span className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500 rounded-bl-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
              <span className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500 rounded-br-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center mb-3">
                <Icon width={22} height={22} className="text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
