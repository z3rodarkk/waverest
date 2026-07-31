"use client"
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { LayoutList, Server, Thunderbolt } from "@gravity-ui/icons";

export default function ValueProps() {
  const valueProps = [
    {
      icon: LayoutList,
      title: "Design to deployment",
      desc: "We handle the entire product lifecycle — from wireframes and design systems through to production infrastructure.",
    },
    {
      icon: Server,
      title: "Scalable architecture",
      desc: "Every project is built on proven patterns: typed APIs, managed databases, CI/CD pipelines, and edge-ready deployments.",
    },
    {
      icon: Thunderbolt,
      title: "Fast iteration",
      desc: "We ship early and often. Small feedback loops, weekly demos, and iterative releases so you always stay in control.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <Badge className="mb-4">What we do</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            End-to-end product delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valueProps.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center mb-5">
                <Icon width={22} height={22} className="text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
